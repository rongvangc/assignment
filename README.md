# Zoo Dashboard Assignment

A simple Zoo Management Dashboard application that displays a list of animals and their real-time status.

## Features
- **List View**: View a list of animals with basic information (name, species, region).
- **Animal Details**: View detailed status (hunger, thirst, hygiene) and biological information.
- **Auto-refresh**: Data automatically refreshes every 60 seconds.
- **Modern UI**: Designed with Tailwind CSS and Shadcn UI.
- **Docker Support**: Ready for production build and deployment using Docker.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI (Radix Primitives)
- **Data Fetching**: TanStack Query (React Query)
- **Validation**: Zod

## Installation & Running

### Prerequisites
- Node.js 18+
- Docker (optional)

### Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open: `http://localhost:3000`

### Run Production with Docker
1. Build and start the container:
   ```bash
   docker compose up -d --build
   ```
2. Open: `http://localhost:3000`
3. Stop the container:
   ```bash
   docker compose down
   ```

## Project Structure
- `src/app`: Pages and API routes (Next.js App Router).
- `src/components`: Reusable UI components.
- `src/lib`: Utilities and mock data generation (zoo.ts).
- `Dockerfile` & `docker-compose.yml`: Container deployment configuration.
