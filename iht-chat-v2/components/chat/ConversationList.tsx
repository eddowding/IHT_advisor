'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Plus, MessageSquare } from 'lucide-react'
import { Conversation } from '@/lib/types'

interface ConversationListProps {
  selectedId: string | null
  onSelectConversation: (id: string) => void
}

export function ConversationList({ selectedId, onSelectConversation }: ConversationListProps) {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [creating, setCreating] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    fetchConversations()

    // Subscribe to changes
    const channel = supabase
      .channel('conversations')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'conversations'
        },
        () => {
          fetchConversations()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const fetchConversations = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data, error } = await supabase
      .from('conversations')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (!error && data) {
      setConversations(data)
    }
  }

  const createNewConversation = async () => {
    if (creating) return

    setCreating(true)
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      setCreating(false)
      return
    }

    const { data, error } = await supabase
      .from('conversations')
      .insert({
        user_id: user.id,
        name: 'New Conversation'
      })
      .select()
      .single()

    if (!error && data) {
      onSelectConversation(data.id)
    }
    setCreating(false)
  }

  return (
    <div className="w-64 min-w-[16rem] bg-gray-50 border-r border-gray-200 flex flex-col">
      <div className="p-4">
        <button
          onClick={createNewConversation}
          disabled={creating}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {conversations.map((conversation) => (
          <button
            key={conversation.id}
            onClick={() => onSelectConversation(conversation.id)}
            className={`w-full text-left p-3 hover:bg-gray-100 transition-colors ${
              selectedId === conversation.id ? 'bg-gray-100' : ''
            }`}
          >
            <div className="flex items-start gap-2">
              <MessageSquare className="w-4 h-4 mt-0.5 text-gray-400" />
              <div className="flex-1 overflow-hidden">
                <p className="font-medium text-sm truncate">{conversation.name}</p>
                {conversation.lastMessage && (
                  <p className="text-xs text-gray-500 truncate">{conversation.lastMessage}</p>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}