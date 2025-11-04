# Vertical Agent Builder

A powerful platform for creating, configuring, and deploying customized AI agents with RAG (Retrieval-Augmented Generation) capabilities.

## Project Overview

This is a full-stack AI agent builder that allows users to create intelligent agents with custom personalities, knowledge bases, and workflows. Built with modern web technologies and powered by Supabase for backend services.

**Live URL**: https://lovable.dev/projects/38f315bd-e83a-411f-9bab-2a77cbbd0c0d

## Quick Start

### Prerequisites

- Node.js (v16 or higher) - [Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- npm or Bun package manager
- A Supabase account and project - [Create one here](https://supabase.com)

### Local Development Setup

Follow these steps to get the project running locally:

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd vertical-agent-builder

# Step 3: Install dependencies
npm i

# Step 4: Set up environment variables (REQUIRED)
# Copy the example environment file
cp .env.example .env.local

# Step 5: Edit .env.local with your Supabase credentials
# See "Environment Variables" section below for details

# Step 6: Start the development server (runs on port 8080)
npm run dev
```

The application will be available at `http://localhost:8080`

## Environment Variables

This project requires environment variables to connect to Supabase. **You must configure these before running the application.**

### Required Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Where to Find Your Supabase Credentials

1. Go to your [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Navigate to **Settings** → **API**
4. Copy the following:
   - **Project URL** → Use for `VITE_SUPABASE_URL`
   - **Project API keys** → **anon/public** key → Use for `VITE_SUPABASE_ANON_KEY`

### Security Notes

- ⚠️ **Never commit `.env.local` to version control** - it's already in `.gitignore`
- ✅ The `.env.example` file contains safe placeholder values for reference
- 🔒 The anon/public key is safe to use in the browser (it's protected by Row Level Security policies)
- ⛔ **Never** put your service role key in `.env.local` or frontend code

### Edge Functions Environment Variables

For Supabase Edge Functions, you'll also need to set these in your Supabase project:

```sh
# Set via Supabase CLI or Dashboard
OPENAI_API_KEY=your_openai_api_key
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

Set these in Supabase Dashboard: **Project Settings** → **Edge Functions** → **Manage environment variables**

## Available Scripts

```bash
# Start development server on port 8080
npm run dev

# Build for production
npm run build

# Build for development environment
npm run build:dev

# Run ESLint
npm run lint

# Preview production build locally
npm run preview
```

## Technology Stack

### Frontend
- **Vite** - Lightning-fast build tool
- **React 18** - UI library with TypeScript
- **React Router v6** - Client-side routing
- **TanStack Query v5** - Server state management
- **shadcn-ui** - Component library built on Radix UI
- **Tailwind CSS** - Utility-first CSS framework

### Backend
- **Supabase** - Backend-as-a-Service
  - PostgreSQL database with Row Level Security (RLS)
  - Authentication & user management
  - Edge Functions (Deno-based serverless functions)
  - Storage for files and documents
  - Real-time subscriptions
- **pgvector** - Vector similarity search for RAG
- **OpenAI API** - AI chat completions and embeddings

## Key Features

### 🤖 AI Agent Builder
- **Persona Configuration** - Define agent personality, tone, and behavior
- **Knowledge Base** - Upload documents for RAG-powered responses
- **File Storage** - Manage agent assets and generated content
- **Testing Environment** - Test agents before deployment
- **Deployment Options** - Configure and deploy agents

### 🧠 RAG (Retrieval-Augmented Generation)
- Vector-based knowledge search using pgvector
- Automatic document chunking and embedding generation
- Context-aware AI responses with knowledge base integration
- Supports text-embedding-ada-002 model (1536 dimensions)

### 🔐 Security Features
- Row Level Security (RLS) policies for data isolation
- User-based access control
- Secure authentication via Supabase Auth
- Environment variable management for sensitive data

### 🪝 Webhook System
- Configure webhooks for agent events
- HMAC signature verification
- Automatic retry logic
- Delivery tracking and monitoring

## Project Structure

```
vertical-agent-builder/
├── src/
│   ├── components/        # React components
│   │   ├── builder/       # Agent builder components
│   │   └── ui/           # shadcn-ui components
│   ├── contexts/         # React contexts (Auth)
│   ├── hooks/            # Custom React hooks
│   ├── services/         # API service layer
│   ├── integrations/     # Third-party integrations
│   │   └── supabase/    # Supabase client & types
│   └── pages/           # Route pages
├── supabase/
│   ├── functions/       # Edge Functions
│   │   ├── ai-chat/    # AI chat handler
│   │   ├── knowledge-base/  # Vector search & embeddings
│   │   └── agents/     # Agent CRUD operations
│   └── migrations/      # Database migrations
├── .env.example         # Environment variables template
└── .env.local          # Your local environment variables (gitignored)
```

## Development Workflow

### Working with Lovable

You can edit this application through [Lovable](https://lovable.dev/projects/38f315bd-e83a-411f-9bab-2a77cbbd0c0d). Changes made via Lovable will be committed automatically to this repo.

### Working Locally

1. Make your changes in your preferred IDE
2. Test locally with `npm run dev`
3. Commit and push changes
4. Changes will be reflected in Lovable

### Working with GitHub Codespaces

1. Navigate to the main page of your repository
2. Click on the "Code" button (green button) near the top right
3. Select the "Codespaces" tab
4. Click on "New codespace" to launch a new Codespace environment
5. Set up your `.env.local` file in the Codespace
6. Edit files directly within the Codespace and commit your changes

## Database Setup

If you're setting up a new Supabase project, you'll need to run the migrations:

```bash
# Install Supabase CLI
npm install -g supabase

# Link to your project
supabase link --project-ref your-project-ref

# Run migrations
supabase db push
```

The migrations will create:
- `agents` table for agent configurations
- `agent_templates` table with default templates
- `agent_knowledge_chunks` table with vector embeddings
- `conversations` and `messages` tables for chat history
- Storage buckets for files and documents
- Vector search functions using pgvector

## Troubleshooting

### Environment Variable Errors

If you see errors about missing Supabase credentials:
1. Verify `.env.local` exists in the root directory
2. Check that `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set
3. Restart the dev server after adding environment variables

### Build Errors

```bash
# Clear cache and reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Try building again
npm run build
```

### Vector Search Issues

Make sure the pgvector extension is enabled in your Supabase project:
1. Go to **Database** → **Extensions**
2. Enable the `vector` extension

## Deployment

### Deploy to Production

Simply open [Lovable](https://lovable.dev/projects/38f315bd-e83a-411f-9bab-2a77cbbd0c0d) and click on **Share** → **Publish**.

### Custom Domain

You can connect a custom domain:
1. Navigate to **Project** → **Settings** → **Domains**
2. Click **Connect Domain**
3. Follow the DNS configuration instructions

Read more: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Documentation

For detailed architecture and development guidelines, see [CLAUDE.md](./CLAUDE.md).

## License

This project is built with Lovable and follows their terms of service.

## Support

- For bugs and feature requests, open an issue on GitHub
- For Lovable-specific questions, visit [Lovable Documentation](https://docs.lovable.dev)
- For Supabase help, see [Supabase Documentation](https://supabase.com/docs)
