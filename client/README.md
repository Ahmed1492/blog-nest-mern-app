# Blog Nest - Client

A modern, responsive blog platform frontend built with React, Vite, and Tailwind CSS. Features a rich text editor, AI-powered content generation, and a comprehensive admin dashboard.

## Features

### Public Features
- **Home Page**: Browse published blogs with category filters
- **Blog Details**: Read full blog posts with rich text formatting
- **Comments System**: Add and view approved comments on blog posts
- **Search Functionality**: Search blogs by title, category, or content
- **About & Contact Pages**: Learn about the platform and get in touch
- **Responsive Design**: Fully responsive UI with smooth animations

### Admin Features
- **Dashboard**: View blog statistics, recent posts, and comment counts
- **Blog Management**: Create, edit, delete, and publish/unpublish blogs
- **Rich Text Editor**: Quill-based WYSIWYG editor for blog content
- **AI Content Generation**: Generate blog content using Google Gemini AI
- **Image Upload**: Upload blog cover images via Cloudinary
- **Comment Moderation**: Approve or delete user comments
- **Authentication**: Secure admin login with JWT tokens

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Quill** - Rich text editor
- **Framer Motion** - Animation library
- **React Hot Toast** - Toast notifications
- **Marked** - Markdown parser

## Project Structure

```
client/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images, icons, and static files
│   ├── components/     # Reusable components
│   │   ├── admin/     # Admin-specific components
│   │   │   ├── CommentsTable.jsx
│   │   │   ├── LatestBlogs.jsx
│   │   │   ├── ListBlogTable.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── SideBar.jsx
│   │   │   └── Summary.jsx
│   │   ├── BlogCard.jsx
│   │   ├── BlogComments.jsx
│   │   ├── BlogDetails.jsx
│   │   ├── BlogList.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── NewsLetter.jsx
│   │   └── ScrollToTop.jsx
│   ├── context/        # React Context API
│   │   └── AppContext.jsx
│   ├── pages/          # Page components
│   │   ├── admin/     # Admin pages
│   │   │   ├── AddBlog.jsx
│   │   │   ├── Comments.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Layout.jsx
│   │   │   └── ListBlogs.jsx
│   │   ├── About.jsx
│   │   ├── Blog.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   └── Search.jsx
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── .env.example        # Environment variables template
├── package.json        # Dependencies
└── vite.config.js      # Vite configuration
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the client directory:
   ```env
   VITE_BACK_END_URL=http://localhost:2000
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_BACK_END_URL` | Backend API URL | `http://localhost:2000` |

## Key Components

### Context (AppContext)
Manages global state including:
- Authentication token
- Blog list
- Search input
- Backend URL
- Navigation helpers

### Pages

#### Public Pages
- **Home**: Landing page with hero section, blog list, and newsletter
- **Blog**: Individual blog post with comments
- **About**: Information about the platform
- **Contact**: Contact form
- **Search**: Search results page

#### Admin Pages
- **Dashboard**: Overview with statistics and recent blogs
- **AddBlog**: Create new blog posts with rich text editor
- **ListBlogs**: Manage all blogs (publish/unpublish/delete)
- **Comments**: Moderate user comments

### Components

#### Public Components
- **Navbar**: Navigation bar with responsive menu
- **Hero**: Landing page hero section
- **BlogCard**: Blog preview card
- **BlogList**: Grid of blog cards with filtering
- **BlogDetails**: Full blog post display
- **BlogComments**: Comment section with form
- **Footer**: Site footer with links
- **NewsLetter**: Email subscription form

#### Admin Components
- **Login**: Admin authentication form
- **SideBar**: Admin navigation sidebar
- **Summary**: Dashboard statistics cards
- **LatestBlogs**: Recent blog posts table
- **ListBlogTable**: Full blog management table
- **CommentsTable**: Comment moderation table

## Features in Detail

### Rich Text Editor
- Powered by Quill.js
- Supports formatting: bold, italic, underline, lists, links
- Image embedding
- Code blocks
- Custom toolbar

### AI Content Generation
- Integrated with Google Gemini AI
- Generate blog content from prompts
- Formatted output with sections and bullet points

### Image Upload
- Cloudinary integration
- Drag-and-drop upload
- Image preview before upload

### Comment System
- User comments require approval
- Admin moderation dashboard
- Real-time comment display

### Authentication
- JWT-based authentication
- Token stored in localStorage
- Protected admin routes
- Auto-redirect on unauthorized access

## Routing

```
/                    - Home page
/about              - About page
/contact            - Contact page
/search             - Search results
/blog/:id           - Individual blog post
/admin              - Admin login (redirects to dashboard if authenticated)
/admin/             - Admin dashboard
/admin/add-blog     - Create new blog
/admin/list-blog    - Manage blogs
/admin/comments     - Moderate comments
```

## Styling

- **Tailwind CSS**: Utility-first CSS framework
- **Custom CSS**: Additional styles in `index.css`
- **Responsive Design**: Mobile-first approach
- **Animations**: Framer Motion for smooth transitions

## Deployment

### Build for Production
```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deploy to Vercel
The project includes a `vercel.json` configuration file for easy deployment to Vercel.

```bash
vercel deploy
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is licensed under the MIT License.
