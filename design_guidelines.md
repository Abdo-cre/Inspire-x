# InspirX Student Platform - Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from modern productivity platforms (Linear, Notion) combined with social platforms (Twitter, Instagram) to create a hybrid academic-social experience. The platform balances utility-focused features (todo lists, timers) with engagement-focused elements (social feed, Q&A).

## Core Design Elements

### Typography
- **Primary Font**: Inter via Google Fonts CDN
- **Hierarchy**:
  - Hero/Page Titles: text-4xl to text-5xl, font-bold
  - Section Headers: text-2xl to text-3xl, font-semibold
  - Card Titles: text-lg, font-semibold
  - Body Text: text-base, font-normal
  - Captions/Meta: text-sm, text-gray-600

### Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, and 16 for consistent rhythm
- Component padding: p-4 to p-6
- Section gaps: gap-6 to gap-8
- Page margins: px-6 to px-8
- Vertical spacing: space-y-6 to space-y-8

### Brand Colors
- **Primary Accent**: #FF3B30 (Red) - CTAs, active states, notifications
- **Neutral Base**: Grays (50-900) for backgrounds, text, borders
- **Success**: Green for achievements, completed tasks
- **Warning**: Amber for deadlines, alerts

## Component Library

### Navigation
**Sidebar** (Fixed Left, ~240px width):
- InspirX logo at top (h-12)
- Vertical nav menu with icons + labels
- Active state: Red accent background (bg-red-50) with red text
- Hover: Light gray background transition
- Collapsed mobile state with hamburger menu

### Cards & Containers
**Standard Card Pattern**:
- White background (bg-white)
- Rounded corners (rounded-lg to rounded-xl)
- Subtle shadow (shadow-sm)
- Padding: p-6
- Border: optional border-gray-100

### Posts/Feed Items
- Avatar (left aligned, w-10 h-10, rounded-full)
- Username + timestamp (text-sm text-gray-500)
- Post content with full-width image support
- Action bar: Like, Comment, Share, Save icons (text-gray-600, hover:text-red-500)

### Forms & Inputs
- Rounded inputs (rounded-lg)
- Border: border-gray-300, focus:border-red-500, focus:ring-red-500
- Label above input (text-sm font-medium text-gray-700)
- Button: bg-red-500 text-white with hover:bg-red-600

### Statistics Cards
- Large numbers (text-4xl font-bold)
- Icon in colored circle background
- Mini charts/progress bars
- Grid layout: 2-4 columns based on viewport

## Page-Specific Guidelines

### Home/Community Feed
- Centered content column (max-w-2xl)
- "Create Post" card at top with textarea + image upload
- Infinite scroll feed with post cards (gap-6)
- Right sidebar: Trending topics, suggested students

### Student Q&A
- Filter bar with subject pills (rounded-full badges)
- Question cards with subject tag, upvote count, response count
- "Ask Question" floating action button (fixed bottom-right, bg-red-500)
- Question detail view: Full question + answer thread below

### AI Assistant
- Split layout: Capabilities grid (left) + chat interface (right)
- Capability cards: Icon + title in 2-column grid
- Chat: Message bubbles (user: bg-red-50, AI: bg-gray-100)
- Input bar at bottom with send button

### Smart Focus
- 4-quadrant layout:
  1. Calendar/Day selector (top-left)
  2. Todo list with checkboxes (top-right)
  3. Pomodoro timer with circular progress (bottom-left)
  4. Study timer with start/pause controls (bottom-right)
- Subject tags as colored pills
- Drag-and-drop for todo reordering

### Statistics Dashboard
- Hero metrics row: Days streak, productivity hours, total tasks (3 columns)
- Study categories: Donut chart with legend
- Quarterly progress: Line/area chart
- Weekly leaderboard: Ranked list with avatars and points
- All charts with smooth entry animations

### Exam Bank
- Search bar with filters dropdown (University, Subject, Level, Year)
- Exam cards in 3-column grid: University logo, course code, year, download button
- PDF preview modal on card click

## Animations
- **Page transitions**: Fade + slide (duration-200)
- **Card hover**: Subtle lift with shadow increase
- **Chart animations**: Staggered entry on scroll (intersection observer)
- **Button interactions**: Scale on click (scale-95)
- **Loading states**: Skeleton screens with pulse animation
- Keep animations subtle and purposeful

## Imagery
- **Hero Images**: Not applicable for dashboard-style platform
- **Avatars**: Circular user photos (w-10 to w-12)
- **Post Images**: Full-width within cards, aspect-ratio-video
- **Icons**: Heroicons via CDN for all UI elements
- **Subject Icons**: Use emoji or simple SVG icons for academic subjects

## Accessibility
- Consistent focus states with ring-2 ring-red-500
- Proper heading hierarchy (h1-h6)
- ARIA labels for icon-only buttons
- Keyboard navigation support
- Color contrast ratio ≥ 4.5:1 for all text

## Responsive Breakpoints
- Mobile (< 768px): Single column, collapsed sidebar
- Tablet (768px - 1024px): 2-column grids, expanded sidebar
- Desktop (> 1024px): Full layouts with 3-4 column grids