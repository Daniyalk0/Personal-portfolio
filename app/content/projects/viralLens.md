---
title: ViralLens
description: AI-Powered PDF Assistant with RAG, Semantic Search, Document Versioning, and Page-Level Citations
actions:
  - type: github
    label: GitHub
    url: https://github.com/Daniyalk0/virallens

---

# ViralLens

ViralLens is a full-stack AI-powered PDF assistant built by Daniyal. It allows users to upload PDF documents, ask questions across selected documents, and receive AI-generated answers grounded in document content with page-level citations.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Node.js
- Express.js
- Supabase PostgreSQL
- pgvector
- Supabase Auth
- Supabase Storage
- pdfjs-dist
- Gemini Embeddings
- Groq LLM

## Highlights

- Email/password authentication using Supabase Auth
- Upload, view, and delete PDF documents
- Replace documents with version tracking
- Ask questions across selected documents
- Retrieval-Augmented Generation (RAG) pipeline
- Semantic search using Gemini embeddings and pgvector
- AI-generated answers with document and page-level citations
- User-specific document and conversation access
- Context-grounded responses using retrieved document chunks
- Private document storage using Supabase Storage
- Retrieval restricted to selected documents' current versions

## Engineering Challenges

- Designed an end-to-end RAG pipeline for PDF question answering.
- Implemented page-level PDF text extraction and chunking.
- Generated and stored vector embeddings using Gemini and PostgreSQL pgvector.
- Built semantic retrieval to identify relevant document chunks for user queries.
- Mapped retrieved chunks back to their original documents and page numbers for citations.
- Implemented backend authentication by verifying Supabase access tokens.
- Enforced user-specific access to documents and conversations.
- Designed document versioning so replacements become active only after successful processing, preventing incomplete uploads from affecting retrieval.
- Integrated Groq LLM responses with retrieved document context to keep answers grounded in source material.

## What I Learned

- Building practical Retrieval-Augmented Generation (RAG) applications
- Working with vector embeddings and semantic search
- Using PostgreSQL and pgvector for similarity search
- Integrating Gemini Embeddings and Groq LLMs
- Processing PDFs and preserving page-level references
- Implementing authentication and authorization across frontend and backend
- Designing document versioning and reliable processing workflows
- Building full-stack applications with Next.js and Express.js
- Handling context retrieval and grounded AI responses

## Limitations

- Scanned and image-only PDFs are not supported because OCR is not implemented.
- Complex PDF tables may not preserve their original layout perfectly.
- Retrieval quality depends on PDF extraction, chunking, embeddings, and similarity thresholds.

## Local Development

### Prerequisites

Make sure you have the following installed:

- Git
- Node.js
- pnpm
- Supabase project with pgvector enabled
- Gemini API key
- Groq API key

### Clone the Repository

```bash
git clone https://github.com/Daniyalk0/virallens.git
cd virallens
```

### Install Dependencies

```bash
pnpm install
```

### Environment Setup

Create environment files using the provided examples:

- `apps/api/.env.example` → `apps/api/.env`
- `apps/web/.env.local` (configure the required frontend variables)

Configure Supabase credentials, database connection, and AI API keys.

### Database Setup

Run the migration:

```text
supabase/migrations/202612110001_initial_schema.sql
```

Ensure the private Supabase Storage bucket `virallens-documents` exists.

### Run Locally

Start the backend in one terminal:

```bash
pnpm dev:api
```

Start the frontend in another terminal:

```bash
pnpm dev:web
```

Frontend: `http://localhost:3000`

Backend: `http://localhost:4000`

## AI Usage

See [`docs/AI_USAGE.md`](https://github.com/Daniyalk0/virallens/blob/main/docs/AI_USAGE.md) for AI tools, instructions, prompts, and examples of AI-generated mistakes identified during development.
