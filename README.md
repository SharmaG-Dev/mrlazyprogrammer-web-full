# Mr. Lazy Programmer - Professional Portfolio & Admin Suite

A high-performance, modern, and aesthetically stunning portfolio platform with a fully dynamic Admin Dashboard. Built with the **T3 Stack** (Next.js, tRPC, Prisma, PostgreSQL) and tailored for speed, SEO, and visual excellence.

## 🚀 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **State Management**: [tRPC](https://trpc.io/) (End-to-end typesafe API)
- **Database**: [Prisma](https://www.prisma.io/) with PostgreSQL
- **Authentication**: [Next-Auth (Auth.js)](https://authjs.dev/)
- **Styling**: [TailwindCSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Editor**: [Tiptap](https://tiptap.dev/) (Borderless Live Editor)
- **Form Handling**: [Formik](https://formik.org/) & [Zod](https://zod.dev/)

## ✨ Key Features

### 🖥️ Frontend (Public)

- **Dynamic Portfolio**: Categorized projects with detailed case studies.
- **Service Showcases**: Clear, professional service listings linked to related work.
- **Live Blog**: Premium storytelling experience with tech stack badges.
- **Dark Mode**: Fully optimized dark/light transitions with hydration safety.
- **Mobile Responsive**: Stunning design across all devices.

### 🔐 Admin Dashboard (Management)

- **Live Content Editor**: Document-style, borderless blog and project editor for a "What You See Is What You Get" experience.
- **Skill Management**: Interactive skill level and tech stack controls.
- **Client & Testimonials**: Manage client relationships and professional feedback.
- **Role-Based Access**: Secure admin routes with permission-based logic.
- **Real-time Updates**: Instant content synchronization across the platform.

## 🛠️ Development & Standards

This project follows professional coding standards for maximum maintainability:

- **Linting**: [ESLint](https://eslint.org/) with Next.js core web vitals and Prettier integration.
- **Formatting**: [Prettier](https://prettier.io/) for consistent code styling.
- **Typesafety**: 100% TypeScript coverage from the database schema to the UI.
- **Code Structure**: Component-driven architecture with clear separation of concerns.

### Getting Started

1. **Clone the repository**:

   ```bash
   git clone <repo-url>
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Environment Variables**:
   Create a `.env` file based on `.env.example` and provide:
   - `DATABASE_URL` (PostgreSQL)
   - `AUTH_SECRET`
   - `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`

4. **Setup Database**:

   ```bash
   npm run db:push
   ```

5. **Run Development Server**:
   ```bash
   npm run dev
   ```

## 📜 License

Designed and developed by Mr. Lazy Programmer.
