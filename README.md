# Student Management System

A simple starter project built with Node.js, Express, HTML, CSS, JavaScript and Supabase.

## 1. Open the project

Open this folder in VS Code.

## 2. Install dependencies

```bash
npm install
```

## 3. Create the Supabase tables

1. Create a project in Supabase.
2. Open **SQL Editor**.
3. Open `sql/schema.sql` from this project.
4. Copy its SQL into the Supabase SQL Editor and click **Run**.

This creates `courses`, `students`, `marks`, and `attendance`.

## 4. Add Supabase connection details

1. In the project root, create a file named `.env`.
2. Copy the contents of `.env.example` into `.env`.
3. In Supabase, open **Project Settings → API** (or API Keys).
4. Copy the Project URL into `SUPABASE_URL`.
5. Copy the publishable/anon key into `SUPABASE_ANON_KEY`.

Use only the publishable/anon key in this starter. Never put a `service_role` or secret key in frontend code or commit it to GitHub. The `.env` file is ignored by Git.

## 5. Run the project

```bash
npm start
```

Open http://localhost:3000 in your browser.

## 6. Push to GitHub

Create an empty GitHub repository, then run these commands from this folder:

```bash
git init
git add .
git commit -m "Initial Student Management System"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your own repository URL.

## Notes

- The student page supports adding, listing and deleting students after Supabase is configured.
- The SQL schema creates all four tables.
- Do not commit `.env`.
