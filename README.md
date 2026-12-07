## 🐐 GOAT Notes

**GOAT Notes** is an AI-powered note-taking application that lets users create, manage, and organize notes while using Google's Gemini AI to get answers based on their saved notes.

## ✨ Features

- **Authentication** – Sign up, log in, and log out securely using Supabase Auth.
- **Note Management** – Create, edit, select, and delete notes.
- **Auto Save** – Automatically saves note content as you type.
- **AI Assistant** – Ask questions about your notes using Google Gemini.
- **AI Conversation** – Maintains conversation context while asking follow-up questions.
- **Dark Mode** – Switch between light and dark themes.
- **Responsive UI** – Sidebar and interface adapt to different screen sizes.
- **Toast Notifications** – Get feedback for actions like creating and deleting notes.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 | Full-stack React framework |
| React 19 | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Supabase Auth | Authentication |
| PostgreSQL | Database |
| Prisma ORM | Database operations |
| Google Gemini API | AI-powered answers |
| pnpm | Package management |

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/goat-notes.git
cd goat-notes
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="your_postgresql_connection_string"

NEXT_PUBLIC_SUPABASE_URL="your_supabase_project_url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your_supabase_anon_key"

GEMINI_API_KEY="your_google_gemini_api_key"
```

Use your own credentials. Never commit your `.env` file.

### 4. Set up the database

```bash
pnpm prisma migrate dev
```

### 5. Start the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```text
src/
├── actions/          # Server Actions
├── app/              # Pages and API routes
│   ├── api/          # API endpoints
│   ├── login/        # Login page
│   └── sign-up/      # Signup page
├── auth/             # Supabase authentication setup
├── components/       # Reusable UI components
├── db/               # Prisma client and database schema
├── gemini.ts         # Gemini API configuration
├── hooks/            # Custom React hooks
├── providers/        # Context providers
└── styles/           # Global and component styles

public/               # Static assets
```

## 🤖 AI Assistant

The AI assistant uses the Google Gemini API to answer questions based on the user's saved notes. It also supports follow-up questions using conversation history.

## 🔐 Security

- Authentication is handled through Supabase.
- Database operations use Prisma ORM.
- API keys and database credentials should be stored in environment variables.
- Environment files are excluded from Git.

## 👨‍💻 Author

**Keshav**


⭐ If you find this project useful, consider giving it a star!