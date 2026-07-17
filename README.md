# LearnSphere - Online Learning Platform

A modern, responsive student learning dashboard built with React, Vite, and Tailwind CSS. LearnSphere provides an intuitive interface for students to explore courses, track learning progress, and manage their educational journey.

## Features

✨ **Modern UI with Glassmorphism** - Beautiful semi-transparent glass effect components with backdrop blur
🎨 **Purple, Black & White Theme** - Premium color scheme with gradient accents
📱 **Fully Responsive** - Mobile-first design that works seamlessly on all devices
🔐 **User Authentication** - Login/Signup system with persistent user sessions
🔍 **Course Search** - Real-time search functionality to find courses by title or description
🏷️ **Category Filters** - Filter courses by Development, Cloud, Design, DevOps categories
📊 **Learning Statistics** - Dashboard showing total courses, completed, in-progress, and certificates
🎯 **Progress Tracking** - Visual progress bars with real-time percentage indicators
📚 **Course Modules** - Detailed course structure with individual modules
✅ **Module Checkboxes** - Click to mark modules as complete with instant progress updates
🔄 **Data Persistence** - All progress and user data saved in localStorage
🎬 **Smooth Animations** - Fade-in, slide transitions, and floating animations for engaging UX

## Tech Stack

- **React 19** - Modern UI library with hooks and Context API
- **React Router v7** - Client-side routing and navigation
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS with custom theme
- **JavaScript (ES6+)** - Modern JavaScript syntax
- **localStorage** - Client-side data persistence
- **Google Fonts** - Inter (body) and Poppins (display) fonts

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx               # Navigation with user authentication menu
│   ├── Login.jsx                # Login form component
│   ├── Signup.jsx               # Registration form component
│   ├── Dashboard.jsx            # Main dashboard with courses and stats
│   ├── CourseDetail.jsx         # Course detail page with modules
│   ├── ProtectedRoute.jsx       # Route protection for authenticated users
│   ├── HeroSection.jsx          # Welcome section
│   ├── StatsCard.jsx            # Learning statistics cards
│   ├── SearchBar.jsx            # Course search input
│   ├── CategoryFilter.jsx       # Category filter buttons
│   ├── CourseCard.jsx           # Individual course card component
│   ├── CourseGrid.jsx           # Grid layout for courses
│   └── Footer.jsx               # Footer with links
├── context/
│   ├── AuthContext.jsx          # User authentication context
│   └── ProgressContext.jsx      # Module progress tracking context
├── data/
│   └── mockData.js              # Mock courses (with modules) and user data
├── App.jsx                      # Main application with routing
├── index.css                    # Global styles and Tailwind config
└── main.jsx                     # Entry point
```

## Installation & Getting Started

1. Install dependencies:
```bash
pnpm install
```

2. Start the development server:
```bash
pnpm dev
```

3. Open your browser and navigate to `http://localhost:3000`

4. You will be redirected to the login page. To get started:
   - **Login**: Enter any email and password (minimum 6 characters)
   - **Signup**: Create a new account with email, name, and password
   - **Demo Credentials**: Use `test@example.com` / `password123`

## How to Use

### First Time Users
1. Click "Create one" on the login page or go to `/signup`
2. Fill in your name, email, and password (min 6 chars)
3. Confirm your password and click "Create Account"
4. You'll be taken to your dashboard

### Managing Your Learning
1. **View All Courses**: Scroll through the course catalog
2. **Search Courses**: Type in the search bar to filter courses
3. **Filter by Category**: Click category buttons to narrow results
4. **Open a Course**: Click any course card to see modules
5. **Track Progress**: Toggle module checkboxes to mark completion
6. **Watch Progress Bar**: See your overall course progress update in real-time
7. **Return to Dashboard**: Click "Back to Courses" to go back
8. **View Stats**: Check updated learning statistics on dashboard

### User Account
- Click your name/avatar in the top right
- View your profile information
- Click "Logout" to end your session

## Build

To create a production build:
```bash
pnpm build
```

To preview the production build locally:
```bash
pnpm preview
```

## Key Components

### Authentication System
- **Login Page**: Email/password login with validation
- **Signup Page**: User registration with password confirmation
- **Persistent Sessions**: User data saved to localStorage
- **Protected Routes**: Dashboard and course pages require authentication
- **User Menu**: Dropdown with user info and logout option

### Navbar
- Sticky navigation with logo and branding
- User authentication menu with profile dropdown
- Mobile-responsive hamburger menu
- Conditional rendering: Login/Signup buttons for non-auth users

### Dashboard
- Personalized welcome message with user name
- Real-time learning statistics (updated based on module completion)
- Continue Learning section showing in-progress courses
- Course search and category filtering
- All courses grid with updated progress

### Course Detail Page
- Course header with title, category, and status
- Overall progress bar showing real-time percentage
- Course modules section with clickable items
- Module completion tracking with visual feedback
- Completion count and progress summary

### Course Cards
- Course image with overlay
- Category and status badges
- Dynamic progress bar (updates based on module completion)
- Course title and description
- Duration information
- Clickable for course navigation

### Search & Filter
- Real-time search across course titles and descriptions
- Category buttons: All, Development, Cloud, Design, DevOps
- Active filter highlighting
- No results message

### Learning Statistics
- Dynamic stats based on actual course progress
- Total Courses, Completed, In Progress, Certificates
- Updates in real-time as modules are completed

### Footer
- Brand information
- Navigation links organized by category
- Social media icons
- Copyright information

## Color Theme

- **Primary (Purple)**: `#a78bfa` - Main brand color
- **Secondary (Pink)**: `#ec4899` - Accent color
- **Background (Dark)**: `#0a0a0a` - Dark background
- **Surface**: `#1a1a1a` - Card backgrounds
- **Text**: `#ffffff` - Primary text
- **Text Muted**: `#a0aec0` - Secondary text

## Animations

- **fadeInUp** - Elements fade in and slide up (0.6s)
- **slideInRight** - Elements slide in from left (0.6s)
- **pulse-glow** - Glowing pulse effect (3s infinite)
- **float** - Floating up and down animation (3s infinite)
- **Hover effects** - Smooth transitions on interactive elements

## Custom CSS Classes

- `.glass` - Glassmorphism effect with backdrop blur
- `.glass-sm` - Smaller glass effect variant
- `.gradient-text` - Gradient text color (purple to pink)
- `.hover-glow` - Glowing box shadow on hover
- `.animate-fadeInUp` - Fade in and up animation
- `.animate-slideInRight` - Slide in from right animation
- `.animate-pulse-glow` - Pulsing glow animation
- `.animate-float` - Floating animation

## Mock Data

The application uses mock data with 10 sample courses across different categories:
- React Fundamentals (Development)
- Advanced JavaScript (Development)
- Cloud Architecture with AWS (Cloud)
- UI/UX Design Principles (Design)
- Docker & Kubernetes (DevOps)
- Web Design Masterclass (Design)
- Python for Data Science (Development)
- Kubernetes Advanced (Cloud)
- DevOps Best Practices (DevOps)
- Full Stack Development (Development)

## Features Implementation

### Authentication
- Login validation: Email format, password minimum 6 characters
- Signup validation: Matching passwords, all fields required
- User session persistence with localStorage
- Automatic logout clears session data
- Protected routes redirect to login if not authenticated

### Module Completion System
- Click any module to toggle completion status
- Completed modules show:
  - Green background color
  - Checkmark icon
  - Strikethrough text
  - "Completed" badge
- Progress bar updates automatically
- Completion percentage recalculated in real-time
- Summary message: "Complete X more modules to finish"

### Dynamic Progress Tracking
- Course progress calculated from module completion percentage
- Dashboard stats update based on actual progress
- Course status (Completed, In Progress, Not Started) changes automatically
- Overall learning statistics reflect real progress data

### Search Functionality
- Searches course titles and descriptions
- Case-insensitive matching
- Real-time filtering
- Works on dashboard with dynamic progress

### Category Filtering
- 5 main categories (All, Development, Cloud, Design, DevOps)
- Active category highlighted with gradient background
- Combined with search for powerful filtering

### Responsive Design
- Mobile-first approach
- Breakpoints: md (768px), lg (1024px)
- Hamburger menu for mobile navigation
- Single column on mobile, multi-column on desktop
- All auth pages and course detail responsive

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Fast HMR (Hot Module Replacement) with Vite
- Optimized CSS with Tailwind purging
- Lazy loading of course images
- Smooth animations with CSS transitions

## Recently Added

- ✅ User login and registration system
- ✅ Protected routes and authenticated sessions
- ✅ Module-based course structure (5-7 modules per course)
- ✅ Module completion checkboxes with instant feedback
- ✅ Real-time progress calculation and display
- ✅ Dynamic dashboard statistics
- ✅ User profile dropdown menu
- ✅ Data persistence with localStorage

## Future Enhancements

- Backend API integration (Node.js/Express, Python, etc.)
- Cloud database for user data sync
- Course enrollment functionality
- Discussion forums and Q&A
- Video course content
- Certificate generation and download
- Instructor dashboard
- Spaced repetition system
- Course recommendations based on progress
- Achievements and badges
- Mobile app (React Native)
- Dark/Light mode toggle
- Advanced analytics

## License

MIT License - Feel free to use this project for learning and development purposes.

## Author

Created with ❤️ as a modern learning platform showcase.
