# Day 24 - React Error Handling Dashboard

## Overview
A React application demonstrating error handling, API integration, and form validation.

## Features
- React Error Boundary using a class component
- API integration using Fetch API
- Loading, success, and error states
- Retry functionality for failed API requests
- Form validation for name and email
- Error Boundary testing with simulated errors
- User-friendly error messages
- Responsive dashboard layout

## Technologies Used
- React.js
- JavaScript (ES6+)
- CSS3
- Fetch API
- JSONPlaceholder API

## Concepts Learned
1. Error Boundaries
2. try/catch/finally
3. HTTP response status handling
4. React useState and useEffect
5. Conditional rendering
6. Form validation
7. Error recovery and retry logic

## API Used
https://jsonplaceholder.typicode.com/posts

## Run Locally
    npm install
    npm run dev

## Folder Structure
    day24-error-handling/
    |-- components/
    |   |-- ApiSection.jsx
    |   |-- ErrorBoundary.jsx
    |   |-- ErrorBoundaryTest.jsx
    |   |-- ErrorFallback.jsx
    |   |-- FormValidation.jsx
    |-- services/
    |   |-- apiService.js
    |-- App.jsx
    |-- App.css
    |-- README.md

---
Part of my React Practice Lab - 30 Days of React Learning.
