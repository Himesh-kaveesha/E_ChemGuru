ChemGuru is a Next.js (TypeScript) chemistry tuition platform with role-based access (Tutor/Student), Prisma + Postgres (Neon), and Auth.js (NextAuth v5).

## Getting Started

1) Install dependencies:

```bash
npm install
```

2) Configure environment variables (create `.env.local`):

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DB?sslmode=require"
AUTH_SECRET="your-strong-secret"
AUTH_URL="http://localhost:3000"
NEXTAUTH_URL="http://localhost:3000"
```

3) Push the Prisma schema:

```bash
npm run db:push
```

4) Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Core routes:
- `/` marketing site
- `/login` and `/register`
- `/teacher` (Tutor-only)
- `/student` (Student-only)

API routes:
- `POST /api/auth/register`
- `POST /api/quiz/start` (student only, creates attempt with timer)
- `POST /api/quiz/submit` (student only, enforces server-side timing)

## Notes
- Roles are stored in the database and enforced in middleware and API routes.
- The registration endpoint currently allows choosing Tutor or Student. Lock this down for production (invite-only or admin approval).
