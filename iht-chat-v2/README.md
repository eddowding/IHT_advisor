# IHT Chat V2 - Vercel + Supabase

A chat application that queries both OpenAI and Claude APIs, synthesizes their responses, and highlights any disagreements.

## Features

- Dual AI integration (OpenAI GPT-4 + Claude 3 Opus)
- Response synthesis with disagreement detection
- Hardcoded authentication for Liz, Ed, and Sarah
- Real-time message updates
- Conversation management with auto-naming
- User isolation (each user sees only their conversations)

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Hosting**: Vercel
- **Testing**: Playwright (E2E)

## Prerequisites

- Node.js 18+
- Supabase account
- OpenAI API key
- Anthropic API key
- Vercel account (for deployment)

## Setup Instructions

### 1. Supabase Setup

1. Create a new Supabase project at https://supabase.com
2. Go to SQL Editor and run the schema from `supabase-schema.sql`
3. Get your project URL and anon key from Settings > API

### 2. Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your values:

```bash
cp .env.local.example .env.local
```

### 3. Create Hardcoded Users

After setting up your environment variables, you need to create the three hardcoded users in Supabase:

1. Go to your Supabase dashboard > Authentication > Users
2. Create three users with these exact credentials:
   - Email: `liz@iht-advisor.com`, Password: `liz123456`
   - Email: `ed@iht-advisor.com`, Password: `ed123456`
   - Email: `sarah@iht-advisor.com`, Password: `sarah123456`

Alternatively, the app will automatically create these users on first login attempt.

### 4. Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### 5. Testing

```bash
# Run E2E tests
npm run test:e2e

# Run tests in UI mode
npx playwright test --ui
```

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to https://vercel.com
2. Import your GitHub repository
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `OPENAI_API_KEY`
   - `ANTHROPIC_API_KEY`
4. Deploy

### 3. Update Supabase

1. In Supabase dashboard, go to Authentication > URL Configuration
2. Add your Vercel URL to:
   - Site URL
   - Redirect URLs

## Project Structure

```
iht-chat-v2/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts       # AI API endpoint
│   ├── chat/
│   │   ├── layout.tsx         # Protected layout
│   │   └── page.tsx          # Main chat interface
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Login page
├── components/
│   ├── auth/
│   │   └── LoginForm.tsx     # Login component
│   └── chat/
│       ├── ChatInterface.tsx  # Chat UI
│       ├── ConversationList.tsx # Sidebar
│       └── MessageBubble.tsx  # Message display
├── lib/
│   ├── ai/
│   │   └── synthesizer.ts    # Response synthesis
│   ├── supabase/
│   │   ├── client.ts         # Browser client
│   │   └── server.ts         # Server client
│   ├── auth-config.ts        # Hardcoded users
│   └── types.ts              # TypeScript types
├── tests/
│   └── chat.spec.ts          # E2E tests
├── middleware.ts             # Auth middleware
└── supabase-schema.sql       # Database schema
```

## Usage

1. Login with one of the hardcoded credentials
2. Click "New Chat" to start a conversation
3. Type your message and press Enter or click Send
4. The app will query both OpenAI and Claude
5. Responses are synthesized and any disagreements are highlighted
6. Conversations are automatically named based on the first message

## Troubleshooting

### Build Errors
- Ensure all environment variables are set
- Check Node.js version (18+)
- Run `npm install` to ensure dependencies are installed

### Authentication Issues
- Verify users are created in Supabase
- Check Supabase URL and anon key
- Ensure redirect URLs are configured

### API Errors
- Verify OpenAI and Anthropic API keys are valid
- Check API rate limits
- Review browser console for detailed errors

## Security Notes

- Hardcoded users are for demo purposes only
- In production, implement proper user registration
- API keys should be kept secure and rotated regularly
- Consider implementing rate limiting for API calls