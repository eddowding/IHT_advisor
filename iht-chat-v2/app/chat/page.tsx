'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { ConversationList } from '@/components/chat/ConversationList'
import { ChatInterface } from '@/components/chat/ChatInterface'
import { LogOut } from 'lucide-react'

export default function ChatPage() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <div className="h-screen flex flex-col">
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm">
        <h1 className="text-xl font-semibold text-gray-900">IHT Chat</h1>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <ConversationList
          selectedId={selectedConversation}
          onSelectConversation={setSelectedConversation}
        />
        
        <div className="flex-1">
          {selectedConversation ? (
            <ChatInterface conversationId={selectedConversation} />
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500">
              Select a conversation or create a new one
            </div>
          )}
        </div>
      </div>
    </div>
  )
}