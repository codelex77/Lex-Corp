# Lex Corp Service Hub

A modern full-stack local services marketplace built with Next.js, Tailwind CSS, and Supabase.

## Features

- **Three User Roles**: Customer, Service Provider, Admin
- **Service Discovery**: Search and filter local service providers
- **Booking System**: Request, confirm, and complete service bookings
- **Real-time Chat**: Direct communication between customers and providers
- **Role-based Dashboards**: Customized experiences for each user type
- **Admin Management**: User moderation and platform oversight

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, Tailwind CSS
- **Backend**: Supabase (Auth, Database, Real-time)
- **UI Components**: Radix UI, shadcn/ui-inspired components
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- A Supabase project

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Copy the environment file and configure:

```bash
cp .env.example .env.local
```

4. Update `.env.local` with your Supabase credentials:
   - `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anon key

### Database Setup

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Copy and run the contents of `supabase/schema.sql`

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── admin/             # Admin dashboard
│   ├── bookings/          # Booking management
│   ├── chat/              # Real-time chat
│   ├── dashboard/         # User dashboards
│   ├── messages/          # Messages list
│   ├── search/            # Service discovery
│   ├── services/          # Service management
│   └── profile/           # User profile
├── components/             # React components
│   ├── layout/            # Layout components
│   └── ui/                # UI primitives
├── contexts/              # React contexts
├── hooks/                 # Custom hooks
├── lib/                   # Utilities and configs
└── types/                 # TypeScript types
```

## User Roles

### Customer
- Search and discover service providers
- Book services
- Chat with providers
- Manage bookings
- Leave reviews

### Service Provider
- Create and manage service listings
- View and manage bookings
- Chat with customers
- Track earnings

### Admin
- Platform overview and statistics
- User management
- Booking oversight

## License

MIT