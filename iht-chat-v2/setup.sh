#!/bin/bash

echo "🚀 IHT Chat V2 Setup Script"
echo "=========================="
echo ""

# Check if .env.local exists
if [ -f .env.local ]; then
    echo "✅ .env.local already exists"
else
    echo "📝 Creating .env.local from template..."
    cp .env.local.example .env.local
    echo "✅ Created .env.local"
    echo ""
    echo "⚠️  IMPORTANT: Edit .env.local with your actual values:"
    echo "   - Supabase project URL and keys"
    echo "   - OpenAI API key"
    echo "   - Anthropic API key"
    echo ""
fi

echo "📦 Installing dependencies..."
npm install

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Configure your environment variables in .env.local"
echo "2. Create a Supabase project and run the schema (supabase-schema.sql)"
echo "3. Run 'npm run dev' to start the development server"
echo ""
echo "For detailed instructions, see README.md"