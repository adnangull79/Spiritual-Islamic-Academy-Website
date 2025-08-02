# Overview

This is a full-stack web application for "The Spiritual Islamic Academy," an online Qur'an learning platform. The application provides a landing page showcasing Islamic education services including Qur'an recitation, Tajweed, Hifz (memorization), and other Islamic studies. The platform appears to be designed to connect students with qualified male and female teachers for flexible online learning.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Styling**: Tailwind CSS with custom Islamic-themed color variables and Shadcn/ui components
- **UI Components**: Comprehensive Radix UI component library with custom styling via class-variance-authority
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Development**: TSX for TypeScript execution in development
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage class)
- **Session Management**: Basic setup for PostgreSQL session storage (connect-pg-simple)

### Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Database**: PostgreSQL (configured via Neon serverless)
- **Schema**: Currently includes a users table with id, username, and password fields
- **Migrations**: Drizzle-kit for schema migrations and database management

### Development Workflow
- **Monorepo Structure**: Shared schema and types between client and server
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)
- **Development Server**: Vite dev server with Express backend integration
- **Hot Module Replacement**: Enabled for rapid development iteration

### Styling and Theming
- **Design System**: Custom Islamic-themed color palette with CSS variables
- **Typography**: Cairo font family for Arabic/Islamic aesthetic
- **Component Library**: Comprehensive UI components including carousels, forms, dialogs, and navigation
- **Responsive Design**: Mobile-first approach with Tailwind CSS utilities

### Form Handling
- **Validation**: React Hook Form with Zod schema validation
- **Components**: Custom form components integrated with the design system

## External Dependencies

### Core Infrastructure
- **Database**: Neon serverless PostgreSQL for scalable cloud database hosting
- **ORM**: Drizzle ORM with Drizzle-kit for database schema management and migrations

### UI and Styling
- **Component Library**: Radix UI primitives for accessible, unstyled components
- **Styling**: Tailwind CSS for utility-first styling approach
- **Icons**: Lucide React for consistent icon set
- **Fonts**: Google Fonts (Cairo) for typography

### Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Development**: TSX for TypeScript execution and hot reloading
- **Replit Integration**: Vite plugins for Replit-specific development features (cartographer, runtime error overlay)

### State Management and Data Fetching
- **Query Management**: TanStack React Query for server state synchronization
- **Form Management**: React Hook Form for efficient form handling

### Additional Libraries
- **Date Handling**: date-fns for date manipulation utilities
- **Utility Libraries**: clsx and class-variance-authority for conditional CSS classes
- **Routing**: Wouter for lightweight client-side routing
- **Command Interface**: cmdk for command palette functionality
- **Carousel**: Embla Carousel React for image/content carousels