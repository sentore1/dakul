'use client'

import { useState, useEffect, useRef } from 'react'
import { MessageCircle, X, Send, Loader2, Package, Mail, Phone, Clock, CheckCheck } from 'lucide-react'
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

interface Product {
  id: string
  name: string
  image: string
  category: string
}

interface Conversation {
  id: string
  product_id: string
  customer_name: string
  customer_email: string
  customer_phone: string | null
  status: string
  unread_admin_count: number
  unread_customer_count: number
  last_message_at: string
  created_at: string
  products?: Product
}

export default function ChatPanel() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const channelRef = useRef<any>(null)

  useEffect(() => {
    fetchConversations()
    subscribeToConversations()

    return () => {
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (selectedConversation) {
      console.log('💬 [Admin] Loading conversation:', selectedConversation.id)
      fetchMessages()
      
      // Set up subscription after brief delay
      const timer = setTimeout(() => {
        subscribeToMessages()
      }, 100)
      
      return () => {
        clearTimeout(timer)
        if (channelRef.current) {
          console.log('🔌 [Admin] Cleaning up subscription')
          supabase.removeChannel(channelRef.current)
          channelRef.current = null
        }
      }
    }
  }, [selectedConversation?.id])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const fetchConversations = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/chat')
      const result = await response.json()

      if (result.success) {
        setConversations(result.conversations || [])
      }
    } catch (error) {
      console.error('Error fetching conversations:', error)
    } finally {
      setLoading(false)
    }
  }

  const subscribeToConversations = () => {
    const channel = supabase
      .channel('admin-conversations')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'chat_conversations'
        },
        () => {
          fetchConversations()
        }
      )
      .subscribe()

    channelRef.current = channel
  }

  const fetchMessages = async () => {
    if (!selectedConversation) return

    try {
      const response = await fetch(`/api/chat?type=messages&conversationId=${selectedConversation.id}`)
      const result = await response.json()

      if (result.success) {
        setMessages(result.messages || [])
        
        // Mark messages as read
        if (result.messages && result.messages.length > 0) {
          await markAsRead()
        }
      }
    } catch (error) {
      console.error('Error fetching messages:', error)
    }
  }

  const subscribeToMessages = () => {
    if (!selectedConversation) {
      console.log('⚠️ [Admin] No conversation selected')
      return
    }

    console.log('🔔 [Admin] Setting up real-time subscription for:', selectedConversation.id)

    // Remove existing subscription
    if (channelRef.current) {
      console.log('🔌 [Admin] Removing old subscription')
      supabase.removeChannel(channelRef.current)
      channelRef.current = null
    }

    const channel = supabase
      .channel(`admin-chat:${selectedConversation.id}`, {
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
          filter: `conversation_id=eq.${selectedConversation.id}`
        },
        (payload) => {
          console.log('📨 [Admin] New message received via real-time!', payload)
          console.log('📨 [Admin] Message content:', payload.new)
          const newMsg = payload.new as Message
          
          // Check for duplicates
          setMessages(prev => {
            // Check by both ID and by content+timestamp (for optimistic messages)
            const existsById = prev.some(m => m.id === newMsg.id)
            const existsByContent = prev.some(m => 
              m.message === newMsg.message && 
              m.sender_type === newMsg.sender_type &&
              Math.abs(new Date(m.created_at).getTime() - new Date(newMsg.created_at).getTime()) < 2000
            )
            
            if (existsById || existsByContent) {
              console.log('⚠️ [Admin] Duplicate message, skipping')
              return prev
            }
            console.log('✅ [Admin] Adding message:', newMsg.message)
            return [...prev, newMsg]
          })
          
          // Auto mark as read
          setTimeout(() => markAsRead(), 500)
        }
      )
      .subscribe((status) => {
        console.log('📡 [Admin] Subscription status:', status)
        if (status === 'SUBSCRIBED') {
          setIsConnected(true)
          console.log('✅✅✅ [Admin] Real-time CONNECTED!')
        } else if (status === 'CLOSED') {
          setIsConnected(false)
          console.error('❌ [Admin] Real-time CLOSED!')
        } else if (status === 'CHANNEL_ERROR') {
          setIsConnected(false)
          console.error('❌ [Admin] Real-time ERROR!')
        }
      })

    channelRef.current = channel
    console.log('✅ [Admin] Subscription configured')
  }

  const markAsRead = async () => {
    if (!selectedConversation) return

    try {
      await fetch('/api/chat', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'mark_read',
          conversationId: selectedConversation.id,
          senderType: 'admin'
        })
      })
      
      // Update local state
      setConversations(prev =>
        prev.map(conv =>
          conv.id === selectedConversation.id
            ? { ...conv, unread_admin_count: 0 }
            : conv
        )
      )
    } catch (error) {
      console.error('Error marking as read:', error)
    }
  }

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedConversation) return

    const messageText = newMessage.trim()
    const tempId = `temp-${Date.now()}`

    try {
      setSending(true)

      // Optimistically add message to UI immediately
      const optimisticMessage: Message = {
        id: tempId,
        conversation_id: selectedConversation.id,
        sender_type: 'admin',
        sender_name: 'Shop Owner',
        message: messageText,
        read: false,
        created_at: new Date().toISOString()
      }
      
      setMessages(prev => [...prev, optimisticMessage])
      setNewMessage('')

      console.log('Admin sending message:', {
        conversationId: selectedConversation.id,
        message: messageText,
        senderType: 'admin'
      })

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'send_message',
          conversationId: selectedConversation.id,
          message: messageText,
          senderType: 'admin',
          senderName: 'Shop Owner'
        })
      })

      const result = await response.json()
      console.log('Admin send message result:', result)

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
        console.error('Failed to send message:', result.error)
        alert('Failed to send message: ' + (result.error || 'Unknown error'))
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

  const updateConversationStatus = async (conversationId: string, status: string) => {
    try {
      const response = await fetch('/api/chat', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'update_status',
          conversationId,
          status
        })
      })

      const result = await response.json()

      if (result.success) {
        fetchConversations()
        if (selectedConversation?.id === conversationId) {
          setSelectedConversation({ ...selectedConversation, status })
        }
      }
    } catch (error) {
      console.error('Error updating status:', error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'closed': return 'bg-gray-100 text-gray-800'
      case 'archived': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTotalUnread = () => {
    return conversations.reduce((sum, conv) => sum + (conv.unread_admin_count || 0), 0)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg border">
      <div className="p-6 border-b">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-medium">Live Chat ({conversations.length})</h2>
            {getTotalUnread() > 0 && (
              <p className="text-sm text-blue-600 mt-1">
                {getTotalUnread()} unread message{getTotalUnread() !== 1 ? 's' : ''}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 h-[600px]">
        {/* Conversations List */}
        <div className="col-span-1 border-r overflow-y-auto">
          {conversations.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No conversations yet</p>
            </div>
          ) : (
            conversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => setSelectedConversation(conv)}
                className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedConversation?.id === conv.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  {conv.products?.image && (
                    <img
                      src={conv.products.image}
                      alt={conv.products.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <p className="font-medium text-sm truncate">{conv.customer_name}</p>
                      {conv.unread_admin_count > 0 && (
                        <span className="bg-blue-600 text-white text-xs rounded-full px-2 py-0.5 ml-2">
                          {conv.unread_admin_count}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 truncate mb-1">
                      {conv.products?.name || 'Product'}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded ${getStatusColor(conv.status)}`}>
                        {conv.status}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(conv.last_message_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Chat Area */}
        <div className="col-span-2 flex flex-col">
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b bg-gray-50">
                <div className="flex justify-between items-start">
                  <div className="flex items-start gap-3">
                    {selectedConversation.products?.image && (
                      <img
                        src={selectedConversation.products.image}
                        alt={selectedConversation.products.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{selectedConversation.customer_name}</h3>
                        {/* Real-time connection indicator */}
                        <div className="flex items-center gap-1 text-xs">
                          <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                          <span className={isConnected ? 'text-green-600' : 'text-gray-500'}>
                            {isConnected ? 'Live' : 'Offline'}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-600 mt-1">
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {selectedConversation.customer_email}
                        </span>
                        {selectedConversation.customer_phone && (
                          <span className="flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            {selectedConversation.customer_phone}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                        <Package className="w-3 h-3" />
                        {selectedConversation.products?.name}
                      </div>
                    </div>
                  </div>
                  <select
                    value={selectedConversation.status}
                    onChange={(e) => updateConversationStatus(selectedConversation.id, e.target.value)}
                    className="px-3 py-1 border rounded text-sm focus:outline-none focus:border-blue-500"
                  >
                    <option value="active">Active</option>
                    <option value="closed">Closed</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 max-h-[400px]">
                {messages.length === 0 ? (
                  <div className="text-center text-gray-500 text-sm mt-8">
                    <MessageCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No messages in this conversation</p>
                  </div>
                ) : (
                  // Remove duplicates before rendering
                  Array.from(new Map(messages.map(m => [m.id, m])).values()).map((msg, index) => (
                    <div
                      key={`${msg.id}-${index}`}
                      className={`flex ${msg.sender_type === 'admin' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-lg p-3 ${
                          msg.sender_type === 'admin'
                            ? 'bg-blue-600 text-white'
                            : 'bg-white border border-gray-200 text-gray-800'
                        }`}
                      >
                        <p className="text-xs opacity-75 mb-1">{msg.sender_name}</p>
                        <p className="text-sm break-words">{msg.message}</p>
                        <div className="flex items-center justify-between gap-2 mt-1">
                          <p className="text-xs opacity-60">
                            {new Date(msg.created_at).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                          {msg.sender_type === 'admin' && msg.read && (
                            <CheckCheck className="w-3 h-3 opacity-75" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t bg-white">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !sending && newMessage.trim() && selectedConversation.status !== 'closed') {
                        sendMessage()
                      }
                    }}
                    placeholder="Type your message..."
                    className="flex-1 p-2 border rounded focus:outline-none focus:border-orange-500"
                    disabled={sending || selectedConversation.status === 'closed'}
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!newMessage.trim() || sending || selectedConversation.status === 'closed'}
                    className="bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white px-4 py-2 rounded transition-colors flex items-center gap-2"
                  >
                    {sending ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send
                      </>
                    )}
                  </button>
                </div>
                {selectedConversation.status === 'closed' && (
                  <p className="text-xs text-gray-500 mt-2">
                    This conversation is closed. Reopen it to send messages.
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <MessageCircle className="w-16 h-16 mx-auto mb-3 opacity-30" />
                <p>Select a conversation to view messages</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
