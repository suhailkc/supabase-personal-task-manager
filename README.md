# Personal Task Manager

A simple task management application built with React, TypeScript, and Supabase.

## Features

- User Authentication (Supabase Auth)
- Create, Read, Update, and Delete tasks
- Mark tasks as completed

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Backend:** Supabase (Auth & Database)

## Getting Started

1. **Clone the repository**
2. **Install dependencies:**
   ```bash
   pnpm install
   ```
3. **Set up environment variables:**
   Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
4. **Run the development server:**
   ```bash
   pnpm dev
   ```
