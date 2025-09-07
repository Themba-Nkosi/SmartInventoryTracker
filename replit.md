# SKS Business Solutions - Full Stack Web Application

## Overview

SKS Business Solutions is a comprehensive full-stack web application built for a construction and maintenance services company. The application serves as both a public-facing website and a content management system (CMS) with administrative capabilities. It features a modern React frontend with a Node.js/Express backend, PostgreSQL database with Drizzle ORM, and integrates with Notion as an external CMS.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **Build Tool**: Vite for development and production builds
- **UI Components**: Radix UI primitives with custom styling

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **Database**: PostgreSQL with Drizzle ORM
- **Session Management**: Express sessions with PostgreSQL store
- **Authentication**: Custom session-based authentication system

### Database Strategy
- **Primary Database**: PostgreSQL via Supabase
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Centralized schema definitions in `shared/schema.ts`
- **Migrations**: Drizzle Kit for database migrations

## Key Components

### 1. Database Models
- **Users**: Authentication and admin management
- **Contact Submissions**: Customer inquiry handling
- **Sessions**: Secure session management
- **Content Management**: Extensible schema for CMS features

### 2. Authentication System
- Session-based authentication using express-session
- PostgreSQL session store for persistence
- Admin role-based access control
- Secure cookie configuration

### 3. API Architecture
- RESTful API design with Express routers
- Modular route organization:
  - `/api/admin/*` - Administrative functions
  - `/api/public/*` - Public content access
  - `/api/notion/*` - Notion CMS integration
  - `/api/vacancies/*` - Job posting management

### 4. Content Management
- Dual content strategy: Database + Notion CMS
- File-based fallback system for static content
- Dynamic content loading with graceful degradation

### 5. Frontend Features
- Responsive design optimized for mobile and desktop
- Component-based architecture with reusable UI elements
- Form handling with React Hook Form and Zod validation
- Image galleries with modal viewers
- Contact forms with server-side validation

## Data Flow

### User Authentication Flow
1. Admin login via `/api/admin/login`
2. Session creation and storage in PostgreSQL
3. Middleware validation for protected routes
4. Role-based access control for administrative functions

### Content Delivery Flow
1. Frontend requests data via TanStack Query
2. API routes fetch from database or Notion
3. Fallback to static JSON files if external sources fail
4. Optimistic updates for better user experience

### Form Submission Flow
1. Client-side validation using Zod schemas
2. API endpoint receives and validates data
3. Database persistence with error handling
4. User feedback via toast notifications

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL connection pooling
- **@notionhq/client**: Notion API integration
- **@tanstack/react-query**: Server state management
- **drizzle-orm**: Type-safe database operations
- **express-session**: Session management
- **react-hook-form**: Form state management
- **zod**: Runtime type validation

### UI/UX Dependencies
- **@radix-ui/***: Accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library
- **wouter**: Lightweight routing

### Development Dependencies
- **vite**: Build tool and dev server
- **typescript**: Static type checking
- **tsx**: TypeScript execution for development

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite builds React app to `dist/public`
2. **Backend Build**: esbuild bundles server code to `dist/index.js`
3. **Database**: Drizzle migrations applied automatically

### Environment Configuration
- **Development**: Uses tsx for hot reloading
- **Production**: Node.js executes bundled JavaScript
- **Database**: Environment variable configuration for connection strings

### Replit Configuration
- **Modules**: Node.js 20, Web, PostgreSQL 16
- **Ports**: Application runs on port 5000
- **Auto-deployment**: Configured for automatic scaling

### Security Considerations
- Session secrets managed via environment variables
- CORS configured for credential handling
- Input validation on all API endpoints
- SQL injection prevention through ORM usage

## Changelog

```
Changelog:
- September 7, 2025. Successfully integrated Supabase as the primary database for the platform
- September 7, 2025. Updated database driver from Neon to postgres-js for better Supabase compatibility
- September 7, 2025. Fixed TypeScript issues in storage layer and optimized query building patterns
- September 2, 2025. Configured Supabase database for CMS backend
- September 2, 2025. Updated header logo with new SKS Business Solutions branding
- September 2, 2025. Prepared separate frontend-build and backend-render folders for deployment
- July 10, 2025. Enhanced client logo carousel with smooth infinite scroll
- July 10, 2025. Replaced all service images with authentic project photos
- July 10, 2025. Updated PSIRA logo across all sections with official version
- July 10, 2025. Added three new authentic projects from company documents
- June 14, 2025. Initial setup
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```