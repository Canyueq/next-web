# Modern Portfolio with Next.js, Shadcn, Supabase, Three.js & ECharts

A modern minimalist personal showcase website featuring interactive 3D visuals, data visualization, and Supabase authentication.

## Features

- **Modern Design**: Clean, minimalist interface with dark mode support
- **Interactive 3D Background**: Rotating cube with HDRI environment mapping using Three.js and React Three Fiber
- **Data Visualization**: Interactive pie chart using ECharts for technology stack distribution
- **Authentication**: Supabase-based login system with email/password and OAuth (GitHub, Google)
- **User Dashboard**: Personal dashboard for authenticated users
- **Profile Management**: Edit and update personal information
- **Project Showcase**: Add, edit, and manage personal projects
- **Blog System**: Create, publish, and manage blog posts
- **Responsive Layout**: Fully responsive design that works on all devices
- **Component Library**: Built with Shadcn/ui for consistent, accessible components

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Shadcn/ui** - UI component library
- **Supabase** - Authentication & database
- **Three.js** & **React Three Fiber** - 3D graphics
- **ECharts** - Data visualization
- **Lucide React** - Icons

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd myApp
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root directory with your Supabase credentials:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

You can get these from your Supabase project dashboard under **Settings > API**.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
myApp/
├── app/                    # Next.js app router pages
│   ├── login/             # Login page
│   ├── register/          # Registration page
│   ├── auth/callback/     # OAuth callback handler
│   ├── dashboard/         # User dashboard
│   │   ├── blog/         # Blog management
│   │   ├── edit/         # Profile editing
│   │   └── projects/     # Project management
│   ├── layout.tsx         # Root layout with navigation
│   └── page.tsx           # Homepage with showcase
├── components/            # React components
│   ├── ui/               # Shadcn/ui components
│   ├── Navbar.tsx        # Dynamic navigation bar with auth state
│   ├── ThreeBackground.tsx # 3D background component with HDRI
│   └── EChartsComponent.tsx # Data visualization component
├── lib/                   # Utility functions
│   └── supabase.ts       # Supabase client initialization
└── public/               # Static assets
```

## Authentication Setup

1. **Enable Auth Providers in Supabase**:
   - Go to your Supabase project dashboard
   - Navigate to **Authentication > Providers**
   - Enable Email/Password and OAuth providers (GitHub, Google)

2. **Configure OAuth**:
   - For GitHub/Google OAuth, you'll need to add your OAuth credentials in the Supabase dashboard
   - Set the redirect URL to `http://localhost:3000/auth/callback` for development

3. **Database Setup** (recommended):
   - The dashboard features require a `profiles` table in Supabase
   - Run the SQL script located at `sql/profiles.sql` in your Supabase SQL Editor
   - This will create the profiles table with proper Row Level Security (RLS) policies
   - The script also automatically creates profiles for existing users

## Dashboard Features

After setting up authentication and the profiles table, users can access:

1. **Personal Dashboard** (`/dashboard`):
   - View account information and quick stats
   - Access profile editing, projects, and blog management

2. **Profile Management** (`/dashboard/edit`):
   - Update personal information (name, bio, job title, company, website)
   - Changes are saved to the `profiles` table

3. **Project Showcase** (`/dashboard/projects`):
   - Add, edit, and delete personal projects
   - Each project includes title, description, technologies, and links
   - Currently uses in-memory storage (can be extended to database)

4. **Blog System** (`/dashboard/blog`):
   - Create, publish, and manage blog posts
   - Support for drafts and published posts
   - Currently uses in-memory storage (can be extended to database)

> **Note**: Projects and blog posts currently use in-memory state for demonstration. To persist data, you can extend the system to use Supabase tables.

## Customization

- **Colors**: Edit CSS variables in `app/globals.css`
- **3D Scene**: Modify `components/ThreeBackground.tsx`
- **Charts**: Update `components/EChartsComponent.tsx`
- **Content**: Edit `app/page.tsx` and `app/layout.tsx`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub/GitLab
2. Import the repository in Vercel
3. Add environment variables in Vercel project settings
4. Deploy

### Other Platforms

The project can be deployed to any platform that supports Next.js 14+.

## License

MIT
