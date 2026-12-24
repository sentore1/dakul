import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '../../../lib/supabase'
import { supabaseAdmin } from '../../../lib/supabaseAdmin'

// GET - Fetch conversations or messages
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const conversationId = searchParams.get('conversationId')
    const productId = searchParams.get('productId')
    const customerEmail = searchParams.get('customerEmail')
    const type = searchParams.get('type') // 'conversations' or 'messages'

    // Fetch messages for a specific conversation
    if (conversationId && type === 'messages') {
      const { data: messages, error } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: true })

      if (error) {
        console.error('Error fetching messages:', error)
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
      }

      return NextResponse.json({ success: true, messages: messages || [] })
    }

    // Find existing conversation for a product and customer
    if (productId && customerEmail && type === 'conversation') {
      const { data: conversation, error } = await supabase
        .from('chat_conversations')
        .select('*')
        .eq('product_id', productId)
        .eq('customer_email', customerEmail)
        .eq('status', 'active')
        .maybeSingle()

      if (error) {
        console.error('Error fetching conversation:', error)
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
      }

      return NextResponse.json({ success: true, conversation })
    }

    // Find by phone number
    const customerPhone = searchParams.get('customerPhone')
    if (productId && customerPhone && type === 'conversation') {
      const { data: conversation, error } = await supabase
        .from('chat_conversations')
        .select('*')
        .eq('product_id', productId)
        .eq('customer_phone', customerPhone)
        .eq('status', 'active')
        .maybeSingle()

      if (error) {
        console.error('Error fetching conversation:', error)
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
      }

      return NextResponse.json({ success: true, conversation })
    }

    // Fetch all conversations (for admin dashboard)
    const { data: conversations, error } = await supabase
      .from('chat_conversations')
      .select(`
        *,
        products:product_id (
          id,
          name,
          image,
          category
        )
      `)
      .order('last_message_at', { ascending: false })

    if (error) {
      console.error('Error fetching conversations:', error)
      return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, conversations: conversations || [] })
  } catch (error: any) {
    console.error('GET chat exception:', error)
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

// POST - Create conversation or send message
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, conversationId, productId, customerName, customerEmail, customerPhone, message, senderType, senderName } = body

    // Create new conversation
    if (action === 'create_conversation') {
      if (!productId || !customerEmail) {
        return NextResponse.json({ 
          success: false, 
          error: 'Missing required fields' 
        }, { status: 400 })
      }

      // Check if conversation already exists
      const { data: existing } = await supabase
        .from('chat_conversations')
        .select('*')
        .eq('product_id', productId)
        .or(`customer_email.eq.${customerEmail},customer_phone.eq.${customerPhone}`)
        .eq('status', 'active')
        .maybeSingle()

      if (existing) {
        return NextResponse.json({ success: true, conversation: existing })
      }

      // Create new conversation
      const { data: conversation, error } = await supabase
        .from('chat_conversations')
        .insert({
          product_id: productId,
          customer_name: customerName || 'Guest',
          customer_email: customerEmail,
          customer_phone: customerPhone || null,
          status: 'active',
          unread_admin_count: 0,
          unread_customer_count: 0,
          last_message_at: new Date().toISOString()
        })
        .select()
        .single()

      if (error) {
        console.error('Error creating conversation:', error)
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
      }

      return NextResponse.json({ success: true, conversation })
    }

    // Send message
    if (action === 'send_message') {
      if (!conversationId || !message || !senderType) {
        console.error('Missing required fields:', { conversationId, message, senderType })
        return NextResponse.json({ 
          success: false, 
          error: 'Missing required fields' 
        }, { status: 400 })
      }

      console.log('=== SENDING MESSAGE ===')
      console.log('Conversation ID:', conversationId)
      console.log('Sender Type:', senderType)
      console.log('Sender Name:', senderName)
      console.log('Message:', message)

      // Insert message
      const { data: newMessage, error: messageError } = await supabase
        .from('chat_messages')
        .insert({
          conversation_id: conversationId,
          sender_type: senderType,
          sender_name: senderName || (senderType === 'admin' ? 'Shop Owner' : 'Customer'),
          message: message,
          read: false
        })
        .select()
        .single()

      if (messageError) {
        console.error('Error sending message:', messageError)
        return NextResponse.json({ success: false, error: messageError.message }, { status: 500 })
      }

      console.log('✅ Message inserted successfully:', newMessage)

      // Update conversation's last_message_at and unread count
      const unreadField = senderType === 'customer' ? 'unread_admin_count' : 'unread_customer_count'
      
      console.log('Updating conversation, unread field:', unreadField)

      const { error: updateError } = await supabaseAdmin
        .rpc('increment_unread', {
          conv_id: conversationId,
          field_name: unreadField
        })
        .then(() => supabaseAdmin
          .from('chat_conversations')
          .update({ 
            last_message_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          })
          .eq('id', conversationId)
        )

      // If RPC doesn't exist, fall back to manual increment
      if (updateError) {
        console.log('RPC failed, using manual increment')
        const { data: conv } = await supabase
          .from('chat_conversations')
          .select(unreadField)
          .eq('id', conversationId)
          .single()

        if (conv) {
          const currentCount = (conv as any)[unreadField] || 0
          await supabaseAdmin
            .from('chat_conversations')
            .update({ 
              [unreadField]: currentCount + 1,
              last_message_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            })
            .eq('id', conversationId)
        }
      }

      return NextResponse.json({ success: true, message: newMessage })
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 })
  } catch (error: any) {
    console.error('POST chat exception:', error)
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

// PATCH - Update conversation status or mark messages as read
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, conversationId, status, senderType } = body

    if (!conversationId) {
      return NextResponse.json({ 
        success: false, 
        error: 'Missing conversationId' 
      }, { status: 400 })
    }

    // Update conversation status
    if (action === 'update_status' && status) {
      const { error } = await supabaseAdmin
        .from('chat_conversations')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', conversationId)

      if (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
      }

      return NextResponse.json({ success: true })
    }

    // Mark messages as read
    if (action === 'mark_read' && senderType) {
      // Mark all unread messages from the other sender as read
      const otherSender = senderType === 'admin' ? 'customer' : 'admin'
      
      const { error: markError } = await supabaseAdmin
        .from('chat_messages')
        .update({ read: true })
        .eq('conversation_id', conversationId)
        .eq('sender_type', otherSender)
        .eq('read', false)

      if (markError) {
        console.error('Error marking messages as read:', markError)
        return NextResponse.json({ success: false, error: markError.message }, { status: 500 })
      }

      // Reset unread count for the viewing user
      const unreadField = senderType === 'admin' ? 'unread_admin_count' : 'unread_customer_count'
      
      const { error: updateError } = await supabaseAdmin
        .from('chat_conversations')
        .update({ [unreadField]: 0 })
        .eq('id', conversationId)

      if (updateError) {
        console.error('Error resetting unread count:', updateError)
      }

      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 })
  } catch (error: any) {
    console.error('PATCH chat exception:', error)
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
