# InternHub – AI-Powered Internship Platform

**Discover opportunities. Build skills. Launch your career.**

InternHub is an AI-powered internship management platform designed to connect students with relevant internship opportunities. It helps students discover internships, manage applications, track their progress and receive AI-driven career guidance.

## Live Demo

**Website:** https://internhub-sepia.vercel.app/

**AI Career Lab:** https://internhub-sepia.vercel.app/career-lab

## Features

### Student Dashboard
- Personalised student dashboard.
- Internship application overview.
- Recommended internship opportunities.
- Profile completion tracking.

### Internship Discovery
- Browse internship opportunities.
- Explore roles across companies.
- View internship details, skills and stipend information.
- Discover opportunities relevant to career interests.

### AI Career Lab
Powered by Google Gemini AI.

- AI-powered resume analysis.
- Technical skill assessment.
- Skill-gap identification.
- Career improvement recommendations.
- Internship role suggestions.

### Application Management
- Track internship applications.
- Monitor application progress.
- Manage saved opportunities.

### Authentication
- Student authentication using Supabase.
- User profile management.
- Database-backed user information.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend framework |
| React | UI development |
| Tailwind CSS | Styling |
| JavaScript / TypeScript | Application logic |
| Supabase | Database and authentication |
| PostgreSQL | Relational database |
| Google Gemini AI | AI-powered career analysis |
| Git & GitHub | Version control |
| Vercel | Deployment and hosting |

## Project Structure

```text
internhub/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   └── lib/
├── .gitignore
├── package.json
├── package-lock.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

*Adjust this illustrative structure to match the actual repository.*

## Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd internhub
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder values with your own credentials.

### 4. Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## AI Integration

InternHub integrates Google's Gemini AI to provide intelligent resume analysis and career recommendations.

The AI Career Lab analyses user-provided resume information and technical skills to identify strengths, highlight skill gaps and suggest potential career paths.

The Gemini API key is stored as a server-side environment variable to protect sensitive credentials.

## Database

Supabase and PostgreSQL support:
- Student profiles.
- Internship listings.
- Internship applications.
- Saved internships.
- Student skills.
- Internship skill requirements.
- Application logbook entries.
- Resume analysis records.

## Deployment

The application is deployed using Vercel.

**Live Application:** https://internhub-sepia.vercel.app/

## Future Enhancements

- Recruiter dashboard and internship management.
- Advanced internship recommendation engine.
- Resume PDF upload and parsing.
- Application status notifications.
- Advanced analytics and career insights.
- Improved mobile experience.

## Author

**Tejas S. Shetty**

Computer Science and Engineering Student

Sahyadri College of Engineering & Management

## License

This project is developed for educational and academic purposes.
