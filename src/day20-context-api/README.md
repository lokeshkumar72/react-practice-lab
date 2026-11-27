# Day 20 - React Context API

## Overview

Learn how to share global state across React components using the Context API without prop drilling.

## Concepts Covered

- createContext()
- Context Provider
- useContext()
- Global state management
- Sharing state between components
- Light and Dark theme switching

## Project Structure

```text
day20-context-api/
├── context/
│   └── ThemeContext.jsx
├── components/
│   ├── Navbar.jsx
│   └── ThemeToggle.jsx
├── App.jsx
├── App.css
└── README.md
```

## Features

- Global theme state using Context API
- Light and Dark mode switching
- Navbar displays the current theme
- Theme updates across multiple components
- No prop drilling

## How It Works

1. `createContext()` creates the ThemeContext.
2. `ThemeProvider` manages the theme state.
3. `useContext()` accesses shared theme data.
4. `toggleTheme()` switches between light and dark modes.
5. Components update automatically when the theme changes.

## Run the Project

From the repository root:

```bash
npm install
npm run dev
```

## Learning Outcome

Understand how React Context API helps manage shared state and avoid prop drilling in component trees.
