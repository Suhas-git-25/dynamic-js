# Dynamic JavaScript Webpages

A multi-page website showcasing various dynamic web components built with vanilla JavaScript. Each page features unique interactive elements, animations, and moving components.

## 🌐 Pages Overview

### 1. **Home Page** (`index.html`)
   - Navigation hub with links to all pages
   - Preview cards for each section
   - Theme switcher
   - Animated background particles

### 2. **Counter Page** (`counter.html`)
   - **Main Counter**: Increment/decrement with rotating rings
   - **Quick Increment**: +5, +10, +25, +100 buttons
   - **Counter History**: Last 10 operations with timestamps
   - **Statistics**: Track increments, decrements, and max value
   - **Auto Counter**: Automatic counting with customizable interval
   - All data persists using localStorage

### 3. **Todo List Page** (`todo.html`)
   - **Task Management**: Add, complete, and delete tasks
   - **Priority System**: High, Medium, Low priorities with color coding
   - **Filtering**: Filter by All, Active, or Completed tasks
   - **Search**: Real-time search through tasks
   - **Statistics**: Task count and completion tracking
   - Persistent storage with localStorage

### 4. **Animation Showcase** (`animations.html`)
   - **Moving Shapes**: Four shapes moving in complex paths
   - **Bouncing Ball**: Physics-based bouncing animation
   - **Rotating Elements**: Multiple rotating boxes
   - **Sliding Elements**: Elements sliding horizontally
   - **Pulsing Circles**: Animated pulsing effects
   - **Color Changer**: Dynamic color transitions
   - Toggle controls for animations

### 5. **Live Clock** (`clock.html`)
   - **Analog Clock**: Rotating hands with smooth animation
   - **Digital Clock**: Real-time display with date and timezone
   - **Stopwatch**: Precise timing with start/stop/reset
   - **Timer**: Countdown timer with minutes/seconds input
   - All clocks update in real-time

### 6. **Interactive Games** (`games.html`)
   - **Memory Game**: Match pairs of cards
   - **Number Guessing**: Guess the number between 1-100
   - **Reaction Time Test**: Test your reaction speed
   - **Snake Game**: Classic snake game with arrow key controls
   - Score tracking and high scores

## ✨ Dynamic Features

### Continuous Animations
- **Floating Particles**: Background particles continuously moving upward
- **Rotating Elements**: Rings, boxes, and shapes rotating continuously
- **Moving Shapes**: Complex path animations with rotation
- **Bouncing Ball**: Physics-based bouncing with squash/stretch
- **Clock Hands**: Smooth rotating analog clock hands
- **Pulsing Effects**: Glowing and pulsing animations

### Interactive Elements
- Real-time updates without page refresh
- Smooth transitions and animations
- Responsive design for all screen sizes
- LocalStorage persistence for user data
- Theme switching across all pages
- Keyboard controls for games

## 🛠️ Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with animations, transitions, and keyframes
- **Vanilla JavaScript** - Dynamic interactions and DOM manipulation
- **LocalStorage API** - Data persistence
- **Canvas API** - Snake game rendering

## 📁 File Structure

```
549-TASK5/
├── index.html          # Home page with navigation
├── counter.html        # Counter page
├── todo.html           # Todo list page
├── animations.html     # Animation showcase
├── clock.html          # Clock page
├── games.html          # Games page
├── styles.css          # Main stylesheet
├── nav.css             # Navigation styles
├── games.css           # Games-specific styles
├── nav.js              # Navigation functionality
├── theme.js            # Theme switcher
├── counter.js          # Counter page logic
├── todo.js             # Todo list logic
├── animations.js        # Animation controls
├── clock.js            # Clock functionality
├── games.js            # Games logic
└── README.md           # Documentation
```

## 🚀 How to Use

1. Open `index.html` in a modern web browser
2. Navigate between pages using the top navigation bar
3. Interact with components on each page:
   - Click buttons, input text, toggle animations
   - Play games, use timers, manage todos
   - Switch themes using the theme switcher
4. All data is automatically saved to localStorage

## 🎨 Themes

- **Light Theme**: Default bright theme
- **Dark Theme**: Dark mode for reduced eye strain
- **Blue Theme**: Blue gradient background
- **Green Theme**: Green gradient background

Theme preference is saved and persists across pages.

## 📱 Responsive Design

All pages are fully responsive and work on:
- Desktop computers
- Tablets
- Mobile phones

The layout adapts automatically to different screen sizes.

## 🌟 Key Highlights

- **6 Complete Pages**: Each with unique functionality
- **Continuous Motion**: Elements constantly moving and animating
- **Interactive Controls**: Toggle animations, play games, manage data
- **Data Persistence**: Todos, counter data, and preferences saved
- **Modern UI**: Clean, professional design with smooth animations
- **No Dependencies**: Pure vanilla JavaScript, no frameworks required

## 🎮 Games Features

- **Memory Game**: Match pairs, track score
- **Number Guessing**: Guess with feedback, track attempts
- **Reaction Test**: Measure reaction time in milliseconds
- **Snake Game**: Classic gameplay with score tracking and high scores

## ⚡ Performance

- Optimized animations using CSS transforms
- Efficient DOM manipulation
- LocalStorage for fast data access
- Smooth 60fps animations

Enjoy exploring all the dynamic webpages!
