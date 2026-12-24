'use client'

import { useState, useEffect, useRef } from 'react'
import { MessageCircle, X, Send, Loader2 } from 'lucide-react'
import { supabase } from '../lib/supabase'

interface Message {
  id: string
  conversation_id: string
  sender_type: 'customer' | 'admin'
  sender_name: string
  message: string
  read: boolean
  created_at: string
}

interface Conversation {
  id: string
  product_id: string
  customer_name: string
  customer_email: string
  customer_phone: string | null
  status: string
  unread_customer_count: number
  last_message_at: string
  created_at: string
}

interface ProductChatProps {
  productId: string
  productName: string
  productImage?: string
  productPrice?: number
}

export default function ProductChat({ productId, productName, productImage, productPrice }: ProductChatProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [sending, setSending] = useState(false)
  const [conversation, setConversation] = useState<Conversation | null>(null)
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: ''
  })
  const [showInfoForm, setShowInfoForm] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const [isConnected, setIsConnected] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const channelRef = useRef<any>(null)
  const isOpenRef = useRef(isOpen) // Track isOpen in a ref to avoid stale closures
  
  // Keep ref in sync with state
  useEffect(() => {
    isOpenRef.current = isOpen
  }, [isOpen])

  useEffect(() => {
    // Expose handleOpen globally for inline button
    if (typeof window !== 'undefined') {
      (window as any).openProductChat = handleOpen
    }
    
    // Load saved phone number but don't auto-load conversation
    // Let user click "Start Chat" to retrieve their conversation
    const savedInfo = localStorage.getItem('customerInfo')
    if (savedInfo) {
      const info = JSON.parse(savedInfo)
      setCustomerInfo(info)
      // Don't auto-load - let user click "Start Chat" button
    }
  }, [productId])

  useEffect(() => {
    if (conversation) {
      console.log('💬 Conversation loaded, setting up chat:', conversation.id)
      fetchMessages()
      
      // Set up subscription after a brief delay to ensure everything is ready
      const timer = setTimeout(() => {
        subscribeToMessages()
      }, 100)
      
      return () => {
        clearTimeout(timer)
        if (channelRef.current) {
          console.log('🔌 Cleaning up subscription')
          supabase.removeChannel(channelRef.current)
          channelRef.current = null
        }
      }
    }
  }, [conversation?.id])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Re-subscribe when chat window opens if we have a conversation but no active channel
    if (isOpen && conversation && !channelRef.current) {
      console.log('🔄 Chat opened, setting up subscription')
      subscribeToMessages()
    }
    
    // Save chat state to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem(`chatState_${productId}`, JSON.stringify({ isOpen }))
    }
  }, [isOpen])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const loadExistingConversation = async (phone: string) => {
    try {
      console.log('🔍 Loading existing conversation for phone:', phone)
      const response = await fetch(`/api/chat?type=conversation&productId=${productId}&customerPhone=${phone}`)
      const result = await response.json()
      
      if (result.success && result.conversation) {
        console.log('✅ Existing conversation found:', result.conversation.id)
        setConversation(result.conversation)
        setUnreadCount(result.conversation.unread_customer_count || 0)
        setShowInfoForm(false) // Hide form since we have a conversation
      } else {
        console.log('ℹ️ No existing conversation found')
      }
    } catch (error) {
      console.error('Error loading conversation:', error)
    }
  }

  const createConversation = async () => {
    if (!customerInfo.phone) {
      setShowInfoForm(true)
      return
    }

    try {
      setLoading(true)
      
      // Save customer info to localStorage
      localStorage.setItem('customerInfo', JSON.stringify(customerInfo))

      console.log('🔍 Checking for existing conversation...')
      
      // First, try to load existing conversation
      const checkResponse = await fetch(`/api/chat?type=conversation&productId=${productId}&customerPhone=${customerInfo.phone}`)
      const checkResult = await checkResponse.json()
      
      if (checkResult.success && checkResult.conversation) {
        // Existing conversation found!
        console.log('✅ Found existing conversation:', checkResult.conversation.id)
        setConversation(checkResult.conversation)
        setUnreadCount(checkResult.conversation.unread_customer_count || 0)
        setShowInfoForm(false)
        return
      }
      
      // No existing conversation, create new one
      console.log('📝 Creating new conversation...')
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'create_conversation',
          productId,
          customerName: customerInfo.phone, // Use phone as name
          customerEmail: `${customerInfo.phone}@phone.local`, // Generate fake email
          customerPhone: customerInfo.phone
        })
      })

      const result = await response.json()

      if (result.success && result.conversation) {
        console.log('✅ New conversation created:', result.conversation.id)
        setConversation(result.conversation)
        setShowInfoForm(false)
      } else {
        alert('Failed to start chat. Please try again.')
      }
    } catch (error) {
      console.error('Error creating conversation:', error)
      alert('Failed to start chat. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const fetchMessages = async () => {
    if (!conversation) return

    try {
      const response = await fetch(`/api/chat?type=messages&conversationId=${conversation.id}`)
      const result = await response.json()

      if (result.success) {
        setMessages(result.messages || [])
        
        // Mark messages as read when viewing
        if (result.messages && result.messages.length > 0) {
          await markAsRead()
        }
      }
    } catch (error) {
      console.error('Error fetching messages:', error)
    }
  }

  const subscribeToMessages = () => {
    if (!conversation) {
      console.log('⚠️ No conversation available for subscription')
      return
    }

    console.log('📡 Setting up real-time subscription for conversation:', conversation.id)

    // Remove existing subscription
    if (channelRef.current) {
      console.log('🔌 Removing old subscription')
      supabase.removeChannel(channelRef.current)
      channelRef.current = null
    }

    // Subscribe to new messages
    const channel = supabase
      .channel(`chat:${conversation.id}`, {
        config: {
          broadcast: { self: false }
        }
      })
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'chat_messages',
          filter: `conversation_id=eq.${conversation.id}`
        },
        (payload) => {
          console.log('📨 New message received via real-time:', payload)
          console.log('📨 Message data:', payload.new)
          const newMsg = payload.new as Message
          
          // Check if message already exists (avoid duplicates from optimistic updates)
          setMessages(prev => {
            // Check by both ID and by content+timestamp (for optimistic messages)
            const existsById = prev.some(m => m.id === newMsg.id)
            const existsByContent = prev.some(m => 
              m.message === newMsg.message && 
              m.sender_type === newMsg.sender_type &&
              Math.abs(new Date(m.created_at).getTime() - new Date(newMsg.created_at).getTime()) < 2000
            )
            
            if (existsById || existsByContent) {
              console.log('⚠️ Message already exists, skipping duplicate')
              return prev
            }
            console.log('✅ Adding new message to list:', newMsg.message)
            return [...prev, newMsg]
          })
          
          // Update unread count if message is from admin
          if (newMsg.sender_type === 'admin') {
            console.log('📬 New admin message, updating unread count')
            setUnreadCount(prev => prev + 1)
          }
          
          // Auto mark as read if chat is open (use ref to avoid stale closure)
          if (isOpenRef.current) {
            console.log('💬 Chat is open, marking as read')
            setTimeout(() => markAsRead(), 500)
          } else {
            console.log('💤 Chat is closed, not marking as read')
          }
        }
      )
      .subscribe((status) => {
        console.log('📡 Subscription status:', status)
        if (status === 'SUBSCRIBED') {
          setIsConnected(true)
          console.log('✅ Real-time connection established successfully!')
        } else if (status === 'CLOSED') {
          setIsConnected(false)
          console.error('❌ Real-time connection CLOSED')
        } else if (status === 'CHANNEL_ERROR') {
          setIsConnected(false)
          console.error('❌ Real-time connection ERROR')
        } else {
          console.log('📡 Connection status:', status)
        }
      })

    channelRef.current = channel
    console.log('✅ Subscription setup complete, channel stored in ref')
  }

  const markAsRead = async () => {
    if (!conversation) return

    try {
      await fetch('/api/chat', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'mark_read',
          conversationId: conversation.id,
          senderType: 'customer'
        })
      })
      
      setUnreadCount(0)
    } catch (error) {
      console.error('Error marking as read:', error)
    }
  }

  const sendMessage = async () => {
    if (!newMessage.trim() || !conversation) return

    const messageText = newMessage.trim()
    const tempId = `temp-${Date.now()}`

    try {
      setSending(true)

      // Optimistically add message to UI immediately
      const optimisticMessage: Message = {
        id: tempId,
        conversation_id: conversation.id,
        sender_type: 'customer',
        sender_name: customerInfo.phone,
        message: messageText,
        read: false,
        created_at: new Date().toISOString()
      }
      
      setMessages(prev => [...prev, optimisticMessage])
      setNewMessage('')

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'send_message',
          conversationId: conversation.id,
          message: messageText,
          senderType: 'customer',
          senderName: customerInfo.phone
        })
      })

      const result = await response.json()

      if (result.success && result.message) {
        // Replace optimistic message with real message from server
        setMessages(prev => {
          const filtered = prev.filter(m => m.id !== tempId)
          // Check if real message already exists (from real-time)
          const exists = filtered.some(m => m.id === result.message.id)
          if (exists) {
            return filtered
          }
          return [...filtered, result.message]
        })
      } else {
        // Remove optimistic message on failure
        setMessages(prev => prev.filter(m => m.id !== tempId))
        setNewMessage(messageText) // Restore message
        alert('Failed to send message. Please try again.')
      }
    } catch (error) {
      console.error('Error sending message:', error)
      // Remove optimistic message on error
      setMessages(prev => prev.filter(m => m.id !== tempId))
      setNewMessage(messageText) // Restore message
      alert('Failed to send message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const handleOpen = () => {
    console.log('🚀 Opening chat modal')
    setIsOpen(true)
    
    // If we already have a conversation loaded, show it directly
    if (conversation) {
      console.log('📖 Conversation already loaded, fetching latest messages')
      fetchMessages()
      markAsRead()
      
      // Ensure subscription is active
      setTimeout(() => {
        if (!channelRef.current) {
          console.log('⚠️ No active subscription, setting up now')
          subscribeToMessages()
        }
      }, 200)
    }
    // If we have phone saved but no conversation loaded, try to load it
    else if (customerInfo.phone) {
      console.log('📞 Have saved phone, attempting to load conversation')
      createConversation() // This will check for existing conversation
    }
    // No phone, show input form
    else {
      console.log('📝 No phone saved, showing input form')
      setShowInfoForm(true)
    }
  }

  return (
    <>
      {/* Hidden Chat Button - triggered by inline button */}
      <button
        onClick={handleOpen}
        className="hidden"
        aria-label="Open chat"
      >
        <MessageCircle className="w-6 h-6" />
        {unreadCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-[400px] h-[600px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 to-orange-500 text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img 
                src="/Logo_white.png" 
                alt="Shop Logo" 
                className="w-10 h-10 object-contain"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-base">Shop Owner</h3>
                  {/* Real-time connection indicator */}
                  {conversation && (
                    <div className="flex items-center gap-1 text-xs bg-white/20 px-2 py-0.5 rounded-full">
                      <div className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-green-300 animate-pulse' : 'bg-gray-300'}`}></div>
                      <span className="font-medium">{isConnected ? 'Live' : 'Offline'}</span>
                    </div>
                  )}
                </div>
                <p className="text-xs opacity-90">Usually replies instantly</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-2 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Product Context Banner */}
          {productImage && (
            <div className="bg-orange-50 border-b border-orange-100 p-3 flex items-center gap-3">
              <img 
                src={productImage} 
                alt={productName}
                className="w-12 h-12 object-cover rounded-lg border border-orange-200"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-orange-600 font-medium mb-0.5">Asking about:</p>
                <p className="text-sm font-semibold text-gray-900 truncate">{productName}</p>
                {productPrice && (
                  <p className="text-xs text-gray-600">{productPrice.toLocaleString()} RWF</p>
                )}
              </div>
            </div>
          )}

          {/* Customer Info Form */}
          {showInfoForm && !conversation && (
            <div className="p-6 flex-1 flex flex-col justify-center bg-gradient-to-b from-orange-50 to-white">
              {/* Product info on input page too */}
              {productImage && (
                <div className="bg-white border border-orange-200 rounded-xl p-3 flex items-center gap-3 mb-6 shadow-sm">
                  <img 
                    src={productImage} 
                    alt={productName}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-orange-600 font-medium mb-0.5">Product:</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{productName}</p>
                    {productPrice && (
                      <p className="text-sm text-orange-600 font-bold">{productPrice.toLocaleString()} RWF</p>
                    )}
                  </div>
                </div>
              )}
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Chat with Us</h3>
                <p className="text-sm text-gray-600">Enter your phone number to start or continue your conversation</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+250 123 456 789"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 text-base transition-colors"
                    required
                    autoFocus
                  />
                </div>
                <button
                  onClick={createConversation}
                  disabled={!customerInfo.phone || loading}
                  className="w-full bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 disabled:from-gray-400 disabled:to-gray-400 text-white py-3 rounded-xl transition-all flex items-center justify-center gap-2 font-semibold shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Connecting...</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-5 h-5" />
                      <span>Continue Chat</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Messages */}
          {conversation && !showInfoForm && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
                {messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                      <MessageCircle className="w-10 h-10 text-orange-600" />
                    </div>
                    <p className="text-gray-500 text-sm font-medium">No messages yet</p>
                    <p className="text-gray-400 text-xs mt-1">Start the conversation!</p>
                  </div>
                ) : (
                  // Remove duplicates before rendering
                  Array.from(new Map(messages.map(m => [m.id, m])).values()).map((msg, index) => (
                    <div
                      key={`${msg.id}-${index}`}
                      className={`flex ${msg.sender_type === 'customer' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          msg.sender_type === 'customer'
                            ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-br-sm'
                            : 'bg-white border border-gray-200 text-gray-800 rounded-bl-sm shadow-sm'
                        }`}
                      >
                        {msg.sender_type !== 'customer' && (
                          <p className="text-xs font-semibold text-orange-600 mb-1">Shop Owner</p>
                        )}
                        <p className="text-sm leading-relaxed break-words">{msg.message}</p>
                        <p className={`text-xs mt-1 ${msg.sender_type === 'customer' ? 'text-orange-100' : 'text-gray-400'}`}>
                          {new Date(msg.created_at).toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      </div>
                    </div>
                  ))
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 bg-white border-t border-gray-200">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !sending && newMessage.trim()) {
                        sendMessage()
                      }
                    }}
                    placeholder="Type your message..."
                    className="flex-1 p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-500 text-sm transition-colors"
                    disabled={sending}
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!newMessage.trim() || sending}
                    className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 disabled:from-gray-300 disabled:to-gray-300 text-white p-3 rounded-xl transition-all disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                  >
                    {sending ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Send className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  )
}
