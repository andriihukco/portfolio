# Supabase Case Studies CMS Setup

This document describes how to set up the Supabase integration for the case studies CMS.

## Prerequisites

1. A Supabase account (free tier works)
2. Node.js project with Next.js 15

## Installation Steps

### 1. Install Supabase Client

Run the following command to install the Supabase JavaScript client:

```bash
npm install @supabase/supabase-js
```

### 2. Set Up Environment Variables

Add the following environment variables to your `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

To get these values:
- Go to [supabase.com](https://supabase.com)
- Create a new project or select an existing one
- Navigate to Project Settings → API
- Copy the Project URL and anon public key

### 3. Set Up Database Tables

Run the SQL script in `supabase-setup.sql` in your Supabase SQL Editor:

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Create a new query
4. Paste the contents of `supabase-setup.sql`
5. Run the query

This will create:
- `case_studies` table with all necessary fields
- Indexes for performance
- Row Level Security (RLS) policies
- Automatic timestamp triggers

### 4. Update Supabase Client Configuration

After installing the Supabase client, update `src/lib/supabase.ts`:

1. Uncomment the import statement
2. Uncomment the supabase client initialization
3. Remove the placeholder line

The file should look like this:

```typescript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

### 5. Enable Authentication (Optional but Recommended)

For the admin panel to work properly, you'll want to enable authentication:

1. In Supabase dashboard, go to Authentication → Providers
2. Enable Email provider (or any provider you prefer)
3. Create an admin user
4. Update the RLS policy in `supabase-setup.sql` to check for specific user roles if needed

## Usage

### Admin Panel

Access the admin panel at `/admin` to:
- Create new case studies
- Edit existing case studies
- Delete case studies
- Publish/unpublish content

### Public Pages

- `/case-studies` - Lists all published case studies
- `/case-studies/[slug]` - Individual case study detail page

### Content Structure

Each case study includes:
- **Title**: Display name
- **Slug**: URL-friendly identifier
- **Type**: Category or type of work
- **Summary**: Brief description for cards
- **Accent**: Color theme (blue, red, green, purple, orange)
- **Metrics**: Array of key metrics/statistics
- **Hook**: Engaging opening statement
- **Problem**: Description of the problem
- **Exploration**: Research and discovery process
- **Solution**: Implemented solution
- **Results**: Outcomes and achievements
- **Published**: Whether to show publicly

## Migration from JSON

To migrate your existing case studies from `src/content/profile.json`:

1. Go to `/admin` in your app
2. Click "New Case Study"
3. Copy the data from your JSON projects array
4. Paste into the appropriate fields
5. Save and publish

## Security Notes

- The current RLS policy allows public read access to published case studies
- Only authenticated users can manage content
- For production, consider:
  - Adding specific admin role checks
  - Implementing proper authentication flow
  - Adding rate limiting
  - Using service role keys for admin operations

## Troubleshooting

### Connection Issues
- Verify your environment variables are set correctly
- Check that your Supabase project is active
- Ensure the anon key has proper permissions

### Empty Results
- Check that case studies are marked as `published: true`
- Verify RLS policies are correctly configured
- Check browser console for error messages

### Build Errors
- Ensure `@supabase/supabase-js` is installed
- Verify TypeScript types are correctly imported
- Check that environment variables are defined in your build environment
