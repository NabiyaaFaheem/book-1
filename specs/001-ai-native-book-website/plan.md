# Implementation Plan: AI-Native Book Website

**Branch**: `001-ai-native-book-website` | **Date**: 2026-02-14 | **Spec**: [link]
**Input**: Feature specification from `/specs/001-ai-native-book-website/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

This plan outlines the implementation of the AI-Native Book Website, a premium single source of truth for AI-Native Driven Development content. The website will feature exactly 5 chapters with 2 topics each, presented with smooth scrolling, chapter navigation, and progress indicators. Built with Next.js 15 App Router, Tailwind CSS, and MDX, the site will offer a mobile-first glassmorphism design with dark/light mode toggle. The solution includes localStorage-based waitlist functionality and meets performance goals of under 1.5s FCP and under 150KB bundle size.

## Technical Context

**Language/Version**: TypeScript 5.3+ with strict mode, Next.js 15 App Router
**Primary Dependencies**: Next.js 15, React 19, Tailwind CSS, shadcn/ui, MDX
**Storage**: Browser localStorage for waitlist form (no backend), file-based content in /content/chapters/
**Testing**: Jest, React Testing Library, Playwright for end-to-end tests
**Target Platform**: Web application supporting modern browsers (Chrome, Firefox, Safari, Edge)
**Project Type**: Web application with static site generation and client-side interactivity
**Performance Goals**: First Contentful Paint (FCP) under 1.5 seconds, Total Bundle Size under 150KB (excluding images)
**Constraints**: Four-page limitation (Home, Book, About, Contact), 5 chapters with 2 topics each, Vercel deployment only
**Scale/Scope**: Static content site with 5 book chapters, single author, no user accounts required

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Compliance Verification

- ✅ Zero External UI Libraries Except shadcn/ui & Tailwind: Using only Tailwind CSS and shadcn/ui components
- ✅ Mobile-First Glassmorphism Design: Will implement mobile-first responsive design with glassmorphism effects
- ✅ MDX Content Management: Using MDX for all book content as required
- ✅ Dark/Light Mode Toggle: Will implement theme switching with user preference persistence
- ✅ Lightning Fast Performance: Targeting FCP under 1.5 seconds and bundle size under 150KB
- ✅ Full Accessibility Compliance: Will implement proper ARIA attributes and keyboard navigation
- ✅ TypeScript Strict Mode: Using TypeScript with strict mode enabled
- ✅ Component Reusability: Building modular, reusable components
- ✅ Content Organization: Storing chapters in /content/chapters/ directory
- ✅ Bundle Size Optimization: Implementing code splitting and lazy loading to meet size constraints
- ✅ Four-Page Limitation: Adhering to Home, Book, About, Contact page structure
- ✅ Book Structure: Organizing content as 5 chapters with 2 topics each
- ✅ Vercel Deployment: Configuring for deployment on Vercel's free tier

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
# Web application structure
public/
├── favicon.ico
└── robots.txt

src/
├── app/                 # Next.js 15 App Router pages
│   ├── layout.tsx       # Root layout with theme provider
│   ├── page.tsx         # Home page
│   ├── about/
│   │   └── page.tsx     # About page
│   ├── book/
│   │   ├── page.tsx     # Book page with chapters
│   │   └── [...slug]/   # Dynamic routes for individual chapters
│   └── contact/
│       └── page.tsx     # Contact page with waitlist form
├── components/          # Reusable UI components
│   ├── ui/              # shadcn/ui components
│   ├── theme-provider.tsx
│   ├── navigation/
│   ├── footer/
│   ├── header/
│   └── book/
│       ├── chapter-nav.tsx
│       ├── progress-bar.tsx
│       └── toc.tsx
├── lib/                 # Utility functions and helpers
│   ├── utils.ts
│   ├── mdx.ts
│   └── constants.ts
├── hooks/               # Custom React hooks
│   └── use-local-storage.ts
├── styles/              # Global styles
│   └── globals.css      # Tailwind and custom styles
├── types/               # TypeScript type definitions
│   └── index.ts
├── content/             # Book content in MDX format
│   └── chapters/        # 5 chapters with 2 topics each
│       ├── chapter-1.mdx
│       ├── chapter-2.mdx
│       ├── chapter-3.mdx
│       ├── chapter-4.mdx
│       └── chapter-5.mdx
└── config/              # Configuration files
    └── site.ts

tests/
├── __mocks__/           # Mock files
├── unit/                # Unit tests
├── integration/         # Integration tests
└── e2e/                 # End-to-end tests with Playwright

components.json          # shadcn/ui configuration
next.config.js           # Next.js configuration
tailwind.config.js       # Tailwind CSS configuration
postcss.config.js        # PostCSS configuration
tsconfig.json            # TypeScript configuration
```

**Structure Decision**: Selected Option 2 - Web application structure to accommodate the Next.js 15 App Router architecture with static site generation and client-side interactivity. This structure supports the four required pages (Home, Book, About, Contact) and includes dedicated directories for components, content, and configuration as required by the constitution.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
