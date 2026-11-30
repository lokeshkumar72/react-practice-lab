@'

# React User Directory

A responsive React application that fetches and displays user information from a public REST API.

## Features

- Fetches users from JSONPlaceholder API
- Displays user name, username, email, phone, company, and website
- Search users by name
- Loading spinner while fetching data
- Error handling with retry functionality
- Empty search results message
- Responsive user card layout

## Technologies Used

- React.js
- JavaScript (ES6+)
- CSS3
- Fetch API
- JSONPlaceholder REST API
- Vite

## React Concepts Learned

- useState
- useEffect
- Fetch API
- async/await
- API response handling
- Conditional rendering
- Array map() and filter()
- Reusable components
- Error handling

## API Endpoint

https://jsonplaceholder.typicode.com/users

## Project Structure

```text
day23-api-integration/
├── components/
│   ├── UserCard.jsx
│   ├── SearchBar.jsx
│   ├── Loader.jsx
│   └── ErrorMessage.jsx
├── services/
│   └── userService.js
├── App.jsx
├── App.css
└── README.md
```
