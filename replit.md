# Overview

LimpaBrasil is a professional cleaning service website built as a full-stack web application. It serves as a business landing page and lead generation platform for a cleaning company, featuring service showcases, company information, customer testimonials, and a contact form system. The application allows potential customers to browse services, view pricing, and submit contact requests for quotes.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built with **React 18** using **TypeScript** and **Vite** as the build tool. The application follows a component-based architecture with:

- **UI Framework**: Radix UI components with shadcn/ui styling system
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Animations**: CSS-based fade-in animations triggered by Intersection Observer

The frontend is structured as a single-page application with modular components for each section (hero, services, about, gallery, testimonials, contact, etc.).

## Backend Architecture
The server-side uses **Node.js** with **Express.js** following a RESTful API pattern:

- **Runtime**: Node.js with ESM modules
- **Web Framework**: Express.js with JSON middleware
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Validation**: Zod schemas shared between frontend and backend
- **Storage**: Configurable storage interface with in-memory implementation (MemStorage)

The backend implements a clean separation of concerns with dedicated modules for routing, storage abstraction, and development tooling.

## Data Storage Solutions
The application uses **PostgreSQL** as the primary database with **Drizzle ORM** for schema management and queries. The database schema includes:

- **Users table**: Basic user authentication (id, username, password)
- **Contact requests table**: Lead capture (name, phone, email, service type, address, message, timestamp)

A storage abstraction layer (IStorage interface) allows for different implementations, currently featuring an in-memory storage for development/testing.

## Development Environment
The project uses a development setup with:

- **Hot Module Replacement**: Vite dev server with Express middleware integration
- **Database Migrations**: Drizzle Kit for schema management
- **Build Process**: Vite for frontend bundling, esbuild for backend compilation
- **TypeScript**: Strict type checking across the entire stack

## Authentication and Authorization
Currently implements basic user schema but no active authentication system. The contact form system operates without authentication, storing lead information directly.

# External Dependencies

## Database
- **Neon Database**: Serverless PostgreSQL hosting (@neondatabase/serverless)
- **Connection**: Configured via DATABASE_URL environment variable

## UI and Styling
- **Radix UI**: Comprehensive headless component library
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography

## Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking
- **ESLint/Prettier**: Code formatting and linting (implied by project structure)

## Form and Validation
- **React Hook Form**: Form state management
- **Zod**: Runtime type validation and schema definition

## Data Fetching
- **TanStack Query**: Server state management and caching
- **Native Fetch**: HTTP client for API requests

## External Integrations
- **WhatsApp Business API**: Direct messaging integration for customer contact
- **Unsplash**: External image hosting for gallery and stock photos
- **Google Fonts**: Web font loading (Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono)

## Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions