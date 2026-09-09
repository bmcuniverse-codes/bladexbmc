# Harbor Grant Network

Responsive grant/member management platform built with Next.js App Router, Supabase Auth/Postgres/Storage, and optional Resend email delivery.

## Features
- One-page public website with smooth section scrolling.
- Responsive desktop/mobile navigation with About, Mission & Vision, Reviews, Contact, Account, Login/Signup, Volunteer and Join Us.
- Admin-created member accounts only; no open registration form.
- Server-generated temporary member passwords.
- Optional password change on first login; member can skip and change later from the Password item in the member sidebar.
- Password reset from admin console.
- Grant, bonus, increase and adjustment allocation records.
- Member payment-request workflow with available-balance validation.
- Admin-created/disabled payment methods that appear immediately in member requests.
- Private admin-uploaded member documents with signed access.
- Member documentation-delivery requests.
- Editable public content: site details, hero, About, Mission & Vision, Reviews, Contact, Navigation, Footer, Privacy, and theme tokens.
- Long-form Privacy Policy page.
- Navy visual system centered on #07111F with electric blue, aqua and gold accents.

## 1. Local setup
```powershell
cd path\\to\\grant-portal
Copy-Item .env.example .env.local
npm install
npm run dev
```
Open http://localhost:3000.

## 2. Supabase
Create a Supabase project. In SQL Editor, run **supabase/schema.sql** in full.

Then set these variables in `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=use-a-long-random-password
RESEND_API_KEY=...
MAIL_FROM=Harbor Grant Network <onboarding@resend.dev>
```

## 3. Push the admin credentials
After the SQL has run:
```powershell
npm run bootstrap-admin
```
The script creates or updates the administrator using the email/password in the environment variables. The service-role key is used only by this trusted server-side script.

## 4. Email delivery
The member creation/reset workflow generates a server-side random temporary password and emails it through Resend. Set `RESEND_API_KEY` and a verified `MAIL_FROM` address. The admin API refuses member creation when Resend is not configured so accounts are not created without a usable credential-delivery path.

## 5. Vercel
Push the project to GitHub:
```powershell
git init
git add .
git commit -m "Initial Harbor Grant Network build"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/harbor-grant-network.git
git push -u origin main
```
Import the repository into Vercel and add the same environment variables. Set `NEXT_PUBLIC_SITE_URL` to your production domain. In Supabase Auth settings, add your production URL to the allowed site/redirect configuration.

## 6. Logo
Replace `public/logo.svg` with the supplied final logo artwork, preserving the same file name, or update `site.logoUrl` from Admin → Settings. The current file is only a built-in placeholder so the project remains runnable until the exact logo asset is available.
# bladexbmc
