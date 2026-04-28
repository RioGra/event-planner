# Event Planner

A modern, intuitive event management application built with React. Plan, organize, and track your events with a beautiful calendar interface and user-specific data persistence.

## 🌟 Features

- **Multi-User Authentication** - Secure registration and login system with persistent sessions
- **Personal Event Management** - Create, edit, and delete events with user-specific isolation
- **Dual Calendar Views** - Switch between detailed month view and comprehensive year overview
- **Smart Event Filtering** - Filter events by date ranges (Today, This Week, All Events)
- **Event Stats Dashboard** - Real-time stat cards showing event counts with quick-filter navigation
- **Color-Coded Events** - Assign custom colors to events for easy visual organization
- **Responsive Design** - Fully optimized for desktop, tablet, and mobile devices
- **Data Persistence** - localStorage integration ensures data survives page refreshes
- **Accessibility** - Semantic HTML, ARIA labels, associated form labels (`htmlFor`/`id`), and keyboard-navigable components — achieving 17/18 on accessibility audit

## 🛠️ Tech Stack

- **React** 19.2.4 - UI framework
- **React Router** 7.13.1 - Client-side routing
- **Vite** 7.3.1 - Build tool and dev server
- **React Bootstrap** 2.10.10 - UI component library
- **React Context API** - Global state management
- **localStorage** - Client-side data persistence
- **React Icons** - Icon library
- **CSS3** - Custom styling with gradients and animations

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

1. Clone the repository

```bash
git clone https://github.com/hyperiondev-bootcamps/GR25040017832
cd event-planner
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📖 Usage

### First Time Setup

1. Navigate to the **Register** page
2. Create your account with username, email, and password
3. Login with your credentials

### Creating Events

1. Click **Add Event** from the dashboard or navigation
2. Fill in event details:
   - Event name
   - Start date (and optional end date for multi-day events)
   - Time
   - Location
   - Description
   - Color code for visual organization
3. Toggle "Block dates on year view" to display colour-coded events in the year calendar

### Managing Events

- **Edit**: Click the Edit button on any event card
- **Delete**: Click the Delete button to remove events
- **Filter**: Use stat cards or date filters to view specific events
- **Navigate**: Switch between Month and Year views with toggle buttons

### Calendar Views

- **Month View**: Detailed calendar grid with clickable dates and event list
- **Year View**: Bird's-eye view of all 12 months with color-coded event indicators

## 📂 Project Structure

```
event-planner/
├── src/
│   ├── assets/          # Images and static files
│   ├── components/      # Reusable UI components
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── context/         # Global state management
│   │   ├── AuthContext.jsx
│   │   └── EventContext.jsx
│   ├── pages/           # Route pages
│   │   ├── Home.jsx
│   │   ├── Dashboard.jsx
│   │   ├── AddEvent.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Help.jsx
│   ├── utils/           # Utility functions (reserved for future use)
│   ├── App.jsx          # Root component — routing and context providers
│   ├── index.css        # Global styles and CSS variables
│   └── main.jsx         # Entry point — renders app into DOM
├── public/              # Public assets
├── index.html           # HTML template
├── eslint.config.js     # ESLint configuration for code quality
├── vite.config.js       # Vite build tool configuration
└── package.json         # Dependencies
```

## 🎨 Design Philosophy

- **Minimalist Aesthetic** - Clean, uncluttered interface focused on functionality
- **Soft Color Palette** - Calming gradients (lavender, pink, blue, sage green)
- **Intuitive Navigation** - Clear visual hierarchy and user-friendly controls
- **Professional Polish** - Consistent spacing, typography, and animations
- **Imagery** - The spa stones motif was chosen intentionally to evoke calm and organisation — reflecting the app's core purpose of bringing clarity to busy schedules. The stacked stones also visually represent event stacking and structured planning. The image appears throughout the app to provide visual consistency across all pages

## 🔐 Data Storage

Events and user data are stored in browser localStorage with the following keys:

- `eventPlanner_users` - Array of registered users
- `eventPlanner_currentUser` - Active user session
- `eventPlanner_isLoggedIn` - Authentication status
- `eventPlanner_events` - All user events

**Note**: Data persists between sessions but is browser-specific. Clearing browser data will reset the application.

## 🌐 Browser Support

- **Chrome** — recommended for development and testing
- **Safari** ⚠️ — Safari's Intelligent Tracking Prevention (ITP) may clear localhost localStorage between sessions. Use Chrome for development and testing.

## 🚧 Future Enhancements

- [ ] Backend integration with database
- [ ] Export events to calendar formats
- [ ] Dark mode toggle
- [ ] Email notifications and reminders
- [ ] Event sharing and collaboration
- [ ] Search and advanced filtering
- [ ] Recurring events support
- [ ] Notes and personal to-do list per event
- [ ] Unit and integration testing (Jest / React Testing Library)

## 👩‍💻 Author

**Gráinne Riordan**  
React Capstone Project - 2026

## 🙏 Acknowledgments

- Inspirational quote by Leonardo da Vinci
- React Icons for the icon library
- HyperionDev Bootcamp for project guidance

---

_"Simplicity is the ultimate sophistication."_ - Leonardo da Vinci
