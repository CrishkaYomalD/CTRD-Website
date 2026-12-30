# NTC R&D Hub

i want to build a website for the research and development department of national transport comission of sri lanka this is there main web page link, https://www.ntc.gov.lk/ later i want to link it to this and its made using php so lets use php for convinience

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://transport-innovate-hub.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c6ec1fce-1a38-4ce1-9a38-009b234beeb3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

### Supabase content management

Apply the content-management migration in `supabase/migrations` before using `/admin` (for example, run `npx supabase db push` from a linked Supabase project or apply the migration through the Supabase SQL editor). The migration creates the NTC content tables, the three content buckets, and their row-level security policies. It does not change the project-submission policies or attachment bucket.

Administrators sign in at `/admin` with their existing Supabase Auth account. Grant access by setting the user's server-managed `app_metadata` to include `"role": "admin"` (or `"roles": ["admin"]`) in the Supabase Dashboard; do not use editable `user_metadata` for authorization. Sign out and back in after changing the role so the JWT is refreshed. No service-role key is used by the browser.
