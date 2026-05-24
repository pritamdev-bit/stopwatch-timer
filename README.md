# Timer & Stopwatch App

A modern, responsive web application that provides both stopwatch and timer functionality with a clean, intuitive user interface. Built with React 19, Vite, and Tailwind CSS.

## 🎯 Features

### Stopwatch
- **Precise Timing**: Tracks minutes, seconds, and centiseconds with real-time updates every 10ms
- **Start/Stop Control**: Easily start and stop the timer
- **Lap Recording**: Record lap times to track split intervals
- **Lap History**: View all recorded laps in a scrollable history panel
- **Reset Function**: Clear all data and start fresh

### Timer
- **Custom Time Input**: Set hours, minutes, and seconds manually
- **Preset Options**: Quick-select presets for common durations:
  - 1 minute
  - 5 minutes
  - 10 minutes
  - 25 minutes (Pomodoro)
  - 1 hour
- **Play/Pause/Resume**: Control timer playback flexibly
- **Visual Progress Ring**: Circular progress indicator shows remaining time
- **Danger Mode**: Visual indicator when time drops below 20% remaining
- **Completion Detection**: Automatically detects when timer reaches zero

### General
- **Tab Navigation**: Switch seamlessly between Stopwatch and Timer
- **Settings Panel**: Placeholder for future customization options
- **Device Status Display**: Shows device ID and application status
- **Responsive Design**: Optimized for desktop viewing with clean, modern UI

## 🛠️ Technology Stack

- **Frontend Framework**: [React 19.2.6](https://react.dev)
- **Build Tool**: [Vite 8.0.12](https://vite.dev)
- **Styling**: [Tailwind CSS 4.3.0](https://tailwindcss.com) with Vite plugin
- **Development Server**: Vite with Hot Module Replacement (HMR)
- **Linting**: ESLint 10.3.0 with React Hooks and Refresh plugins
- **Package Manager**: Bun

## 📁 Project Structure

```
timer-stopwatch/
├── src/
│   ├── components/
│   │   ├── Footer.jsx          # Footer with device status
│   │   ├── Header.jsx          # Navigation tabs (Stopwatch/Timer/Settings)
│   │   ├── Stopwatch.jsx       # Stopwatch component with lap tracking
│   │   └── Timer.jsx           # Timer component with presets
│   ├── App.jsx                 # Main app component with tab state
│   ├── App.css                 # App-specific styles
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
├── public/                      # Static assets
├── package.json                 # Project dependencies and scripts
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint configuration
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ or Bun installed
- npm, yarn, or Bun package manager

### Installation

1. **Clone or navigate to the project**
   ```bash
   cd timer-stopwatch
   ```

2. **Install dependencies**
   ```bash
   bun install
   # or
   npm install
   ```

### Running the Development Server

Start the development server with hot module replacement:

```bash
bun dev
# or
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Create an optimized production build:

```bash
bun run build
# or
npm run build
```

Output files will be in the `dist/` directory.

### Linting

Check code quality with ESLint:

```bash
bun run lint
# or
npm run lint
```

### Preview Production Build

Preview the production build locally:

```bash
bun run preview
# or
npm run preview
```

## 📝 Component Details

### App.jsx
- Main application container managing tab state
- Renders Header, content (Stopwatch/Timer), and Footer
- Responsive layout with border and rounded corners

### Stopwatch.jsx
- Uses `setInterval` for precise 10ms timing updates
- Manages minute, second, and centisecond states
- Stores laps in an array with full timing data
- Display format: `MM:SS:CS`

### Timer.jsx
- Uses `requestAnimationFrame` for smooth animation
- Calculates remaining time based on performance.now()
- Includes circular progress ring with SVG
- Supports manual input (hours, minutes, seconds)
- Quick preset buttons for common durations

### Header.jsx
- Tab navigation between Stopwatch and Timer
- Settings button placeholder
- Uses Lucide icons for visual indicators

### Footer.jsx
- Displays device ID and application status
- Can be extended for future notifications

## 🎨 Styling

- **Framework**: Tailwind CSS v4 with Vite integration
- **Color Scheme**: Minimalist black and white with gray accents
- **Layout**: Flexbox-based responsive design
- **Typography**: System fonts with consistent sizing

## 📦 Dependencies

### Production
- `react`: ^19.2.6
- `react-dom`: ^19.2.6
- `tailwindcss`: ^4.3.0
- `@tailwindcss/vite`: ^4.3.0

### Development
- `vite`: ^8.0.12
- `@vitejs/plugin-react`: ^6.0.1
- `eslint`: ^10.3.0
- `eslint-plugin-react-hooks`: ^7.1.1
- `eslint-plugin-react-refresh`: ^0.5.2

## 🔧 Configuration Files

- **vite.config.js**: Enables React and Tailwind CSS plugins
- **eslint.config.js**: Defines linting rules for React projects
- **package.json**: Manages dependencies, scripts, and project metadata

## 🚦 Future Enhancements

- [ ] Settings page with customization options
- [ ] Sound/notification alerts when timer completes
- [ ] Dark mode theme toggle
- [ ] Save/export lap history
- [ ] Keyboard shortcuts
- [ ] Mobile responsive design
- [ ] Audio notification on timer completion

## 📄 License

This project is part of the Cohort 2026 small projects collection.

## 👨‍💻 Development Notes

- The stopwatch uses JavaScript's `setInterval` for timing
- The timer uses `requestAnimationFrame` for smooth, high-performance updates
- All components use React Hooks for state management
- No external state management library is used
- Tailwind CSS handles all styling with utility classes

---

**Happy timing! ⏱️**
