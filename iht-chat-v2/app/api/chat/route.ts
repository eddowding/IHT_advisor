import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { OpenAI } from 'openai'
import Anthropic from '@anthropic-ai/sdk'
import { synthesizeAIResponses } from '@/lib/ai/synthesizer'
import { Message } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { messages, conversationId } = await request.json()

    // Get system prompt from config (or use default)
    const { data: configData } = await supabase
      .from('system_config')
      .select('value')
      .eq('key', 'system_prompt')
      .single()

    const systemPrompt = configData?.value || 'You are a helpful assistant.'

    // Initialize API clients
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY!
    })

    const anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY!
    })

    // Format messages for both APIs
    const openaiMessages = [
      { role: 'system' as const, content: systemPrompt },
      ...messages.map((msg: Message) => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content
      }))
    ]

    const claudeMessages = messages.map((msg: Message) => ({
      role: msg.role === 'user' ? 'user' as const : 'assistant' as const,
      content: msg.content
    }))

    // Call both APIs in parallel
    const [openaiResponse, claudeResponse] = await Promise.all([
      openai.chat.completions.create({
        model: 'gpt-4-turbo-preview',
        messages: openaiMessages,
        temperature: 0.7,
      }),
      anthropic.messages.create({
        model: 'claude-3-opus-20240229',
        system: systemPrompt,
        messages: claudeMessages,
        max_tokens: 1024,
      })
    ])

    const openaiText = openaiResponse.choices[0].message.content || ''
    const claudeText = claudeResponse.content[0].type === 'text' ? claudeResponse.content[0].text : ''

    // Synthesize responses
    const synthesis = synthesizeAIResponses(openaiText, claudeText)

    return NextResponse.json(synthesis)
  } catch (error) {
    console.error('Error in chat API:', error)
    return NextResponse.json(
      { error: 'Failed to get AI responses' }, 
      { status: 500 }
    )
  }
}