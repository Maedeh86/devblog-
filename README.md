# DevBlog - Fullstack Blog Platform

Complete fullstack blog application built with Next.js 14, TypeScript, Supabase, and Tailwind CSS.


## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL (Supabase)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Styling**: Tailwind CSS
- **Deployment**: Vercel


Visit `http://localhost:3000`
https://github.com/Maedeh86/devblog-


## Features

### Authentication
- User registration with email/password
- Secure login
- Logout functionality
- Protected routes with middleware

### Posts
- Create posts with title, content, and optional image
- Edit own posts
- Delete own posts
- View all posts
- Search posts by title

### Comments
- Add comments to posts
- Reply to comments (nested up to 5 levels)
- Delete own comments
- Post authors can delete any comment on their posts

### Image Upload
- Upload images via Supabase Storage
- Preview before upload
- Automatic URL generation

### Search
- Real-time search by post title
- Debounced input (500ms)
- URL parameters for shareable searches

## Project Structure

```
devblog-english/
├── app/
│   ├── auth/              # Authentication pages
│   ├── posts/             # Post pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
├── lib/
│   ├── supabase/         # Supabase clients
│   ├── actions/          # Server actions
│   └── utils.ts          # Utilities
├── database/
│   └── schema.sql        # Database schema
├── middleware.ts         # Auth middleware
└── package.json          # Dependencies
```


## Testing

1. **Authentication**: Register, login, logout
2. **Posts**: Create, edit, delete posts
3. **Comments**: Add, reply, delete comments
4. **Search**: Search for posts by title
5. **Responsive**: Test on mobile, tablet, desktop

## License

Educational project for assignment submission.
