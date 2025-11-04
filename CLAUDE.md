# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a vertical AI agent builder platform that allows users to create, configure, and deploy customized AI agents. Built with Vite + React + TypeScript, it uses Supabase for backend infrastructure including authentication, database, storage, and edge functions.

## Development Commands

```bash
# Development server (runs on port 8080)
npm run dev

# Production build
npm run build

# Development build
npm run build:dev

# Linting
npm run lint

# Preview production build
npm run preview

# Install dependencies
npm i
```

Note: This project can use either npm or Bun (bun.lockb present), but npm is the standard.

## Architecture

### Frontend Architecture

**Tech Stack:**
- Vite (build tool)
- React 18 with TypeScript
- React Router v6 (routing)
- TanStack Query v5 (server state management)
- shadcn-ui + Radix UI (component library)
- Tailwind CSS (styling)

**Route Structure:**
- `/` - Landing page
- `/auth` - Authentication page
- `/templates` - Agent template gallery (protected)
- `/builder/:templateId?` - Agent builder interface (protected)
- `/dashboard` - User dashboard with agent management (protected)
- `/portal/:agentId` - Client-facing agent interaction portal (protected)

**Key Architectural Patterns:**
- Protected routes use `ProtectedRoute` component that checks `AuthContext`
- All routes except `/auth` are nested under the `Index` component
- Server state is managed via React Query with custom hooks
- Authentication state is managed via `AuthContext` provider
- Path aliasing: `@/` maps to `src/`

### Backend Architecture (Supabase)

**Database Tables:**
- `agents` - AI agent configurations with JSONB fields for persona, knowledge base, workflow, branding, and deployment configs
- `agent_templates` - Pre-built agent templates with default configurations
- `agent_knowledge_chunks` - Vector embeddings (1536 dimensions) for RAG-based knowledge retrieval
- `conversations` and `messages` - Chat history storage
- Webhook-related tables (see webhookService.ts)

**Storage Buckets:**
- `agent-documents` - User-uploaded documents for knowledge base
- `agent-logos` - Branding assets
- `generated-content` - AI-generated outputs

**Edge Functions** (`supabase/functions/`):
- `ai-chat` - Handles AI chat requests with knowledge base integration
- `agents` - Agent CRUD operations
- `agent-templates` - Template management
- `knowledge-base` - Vector search and document processing
- `webhook-dispatcher` - Webhook event routing
- `webhook-response-handler` - Incoming webhook processing
- `webhook-tester` - Webhook testing utilities

**Vector Search:**
- Uses pgvector extension with HNSW indexing
- `search_agent_knowledge()` function performs cosine similarity search
- Default threshold: 0.7, default match count: 5

### Service Layer (`src/services/`)

**Key Services:**
- `aiService.ts` - AI chat integration, conversation management, integrates with knowledge base search before sending to edge function
- `agentService.ts` - Agent CRUD operations
- `fileStorageService.ts` - File upload/download to Supabase storage
- `knowledgeBaseService.ts` - Vector-based knowledge search wrapper
- `webhookService.ts` & `webhookIntegration.ts` - Webhook configuration and delivery management

All services use the Supabase client from `@/integrations/supabase/client`.

### Custom Hooks (`src/hooks/`)

**Data Fetching Hooks:**
- `useAgents.ts` - Agent data management (includes `useAgent` for single agent)
- `useAgentTemplates.ts` - Template data fetching
- `useConversations.ts` - Conversation list management
- `useWebhooks.ts` - Webhook configuration management

**Functional Hooks:**
- `useAIChat.ts` - AI chat interface with streaming support
- `useConversationTracking.ts` - Track and auto-create conversations
- `useFileUpload.ts` - File upload to Supabase storage
- `useFileProcessing.ts` - File processing and knowledge base ingestion
- `useUserRegistration.ts` - User registration flow

## Agent Builder Configuration

The `AgentBuilder` component has 5 main tabs:

1. **Persona** (`PersonaConfig.tsx`) - Configure agent personality, tone, and behavior
2. **Knowledge** (`KnowledgeBase.tsx`) - Upload and manage documents for RAG
3. **Files** (`FileStorage.tsx`) - General file management
4. **Testing** (`AgentTester.tsx`) - Test agent responses before deployment
5. **Deploy** - Deployment configuration (coming soon)

Agent configuration is stored in the `agents` table with JSONB fields allowing flexible schema evolution.

## Important Implementation Details

**Authentication Flow:**
- Supabase Auth manages user sessions
- `AuthContext` provides `user`, `signOut`, and `loading` state
- Protected routes redirect to `/auth` if user is not authenticated
- RLS policies enforce user-level data isolation

**AI Chat Flow:**
1. User sends message via `ChatInterface` component
2. `useAIChat` hook calls `aiService.sendMessage()`
3. aiService searches `agent_knowledge_chunks` for relevant context
4. Request + context sent to `ai-chat` edge function
5. Response streamed back and saved to `messages` table
6. Conversation auto-created on first message if not exists

**Knowledge Base Ingestion:**
1. User uploads document via `KnowledgeBase` component
2. File uploaded to `agent-documents` bucket
3. Edge function processes document (chunking)
4. Chunks converted to embeddings (OpenAI ada-002, 1536 dims)
5. Stored in `agent_knowledge_chunks` table with vector index

**File Path Structure in Storage:**
- Files are organized by user ID: `{user_id}/{filename}`
- RLS policies ensure users only access their own files
- Public buckets but access controlled via policies

## Development Notes

**Supabase Configuration:**
- Supabase URL and anon key are in `src/integrations/supabase/client.ts`
- Database types are auto-generated in `src/integrations/supabase/types.ts`
- Migrations in `supabase/migrations/` - run via Supabase CLI

**Component Library:**
- shadcn-ui components in `src/components/ui/`
- Use `components.json` for shadcn-ui configuration
- Tailwind config in `tailwind.config.ts`

**Type Safety:**
- Database types imported from `@/integrations/supabase/types`
- Use Supabase-generated types for queries
- TypeScript strict mode enabled

**Common Patterns:**
- Use custom hooks for data fetching, not direct Supabase calls in components
- Service layer abstracts Supabase operations
- React Query handles caching, refetching, and optimistic updates
- JSONB fields allow flexible configuration without schema migrations
