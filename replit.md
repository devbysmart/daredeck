# DareDeck - Truth or Dare Party Game

## Overview

DareDeck is a mobile-first party game application that delivers an immersive Truth or Dare experience. The application features a card-based interface inspired by modern mobile entertainment apps (Tinder, Instagram Stories, Duolingo), providing quick prompt selection, engaging full-screen card displays, and native sharing capabilities. Built as a single-page application with a focus on distraction-free, vertical-stack layout optimized for mobile devices.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management
- Framer Motion for animations and card transitions

**UI Framework:**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Google Fonts integration (Poppins for headings, Inter for body text)
- Mobile-first responsive design with full-screen viewport approach (100vh sections)

**Design System:**
- Custom color scheme with primary purple accent (`--primary: 280 85% 60%`)
- Extended border radius scale including `rounded-3xl` (24px) for card-style elements
- Custom CSS variables for theming (light/dark mode support)
- Elevation system using shadow utilities and custom hover/active states

**Component Architecture:**
- Three main screens: GameSelection, PromptCard, ShareModal
- Single-page application with screen state management in Home component
- Reusable UI components from shadcn/ui library
- Test/example components provided for isolated development

### Backend Architecture

**Technology Stack:**
- Node.js with Express.js for HTTP server
- TypeScript throughout the stack with ESM modules
- Development mode with tsx for hot reloading
- Production build using esbuild for server bundling

**API Design:**
- RESTful endpoint: `GET /api/prompts/random/:type` (where type is "truth" or "dare")
- Zod schema validation for request parameters
- JSON responses with error handling
- Request logging middleware for API routes

**Data Layer:**
- In-memory storage implementation (MemStorage class) for development
- IStorage interface defining contract for data access
- Pre-seeded with 15+ truth prompts and 15+ dare prompts
- UUID-based prompt identifiers

**Server Configuration:**
- Vite middleware integration for development HMR
- Static file serving for production builds
- Custom error overlay plugin for development
- Request/response logging with duration tracking

### External Dependencies

**Database (Configured but not actively used):**
- Drizzle ORM configured for PostgreSQL via `@neondatabase/serverless`
- Schema defined in `shared/schema.ts` with Zod validation
- Migration system setup via drizzle-kit
- Currently uses in-memory storage; database integration ready for future scaling

**UI Component Libraries:**
- Radix UI primitives (20+ components): accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, popover, select, slider, switch, tabs, toast, tooltip, and more
- class-variance-authority (CVA) for component variant management
- cmdk for command palette functionality
- embla-carousel-react for carousel components
- react-day-picker for calendar/date selection
- vaul for drawer/bottom-sheet components
- recharts for potential data visualization

**Social Sharing:**
- Native Web Share API integration for cross-platform sharing
- Fallback to clipboard copying when native share unavailable
- Social media icon integration via react-icons (WhatsApp, Telegram)
- Custom share modal with multiple sharing options

**Development Tools:**
- Replit-specific plugins: runtime error modal, cartographer, dev banner
- TypeScript path aliases for clean imports (@/, @shared/, @assets/)
- PostCSS with Tailwind CSS and Autoprefixer
- ESLint and TypeScript strict mode enabled

**Fonts:**
- Google Fonts CDN for Poppins (headings) and Inter (body text)
- Font weights: 400, 500, 600, 700, 800 preloaded
- Display swap strategy for optimal loading performance

**Session Management (Configured):**
- connect-pg-simple for PostgreSQL session storage
- Express session middleware ready for user authentication features

**Utilities:**
- date-fns for date manipulation
- clsx and tailwind-merge (via cn utility) for conditional class names
- nanoid for generating unique identifiers
- react-hook-form with @hookform/resolvers for form validation