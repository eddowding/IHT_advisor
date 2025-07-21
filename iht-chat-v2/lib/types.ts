export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Message {
  id?: string;
  conversation_id: string;
  role: 'user' | 'assistant';
  content: string;
  openai_response?: string;
  claude_response?: string;
  disagreements?: string[];
  created_at?: string;
}

export interface Conversation {
  id: string;
  user_id: string;
  name: string;
  created_at: string;
  updated_at: string;
  lastMessage?: string;
}

export interface SynthesisResult {
  response: string;
  disagreements?: string[];
  openaiResponse: string;
  claudeResponse: string;
}