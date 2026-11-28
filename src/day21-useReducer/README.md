# Day 21 - React useReducer Hook

## Overview

Built a Task Manager application using React's useReducer Hook to understand structured state management.

## Features

- Add new tasks
- Mark tasks as completed
- Undo completed tasks
- Delete tasks
- Display total, completed, and pending task counts
- Empty-state message
- Responsive mobile and desktop design

## Concepts Learned

### 1. useReducer

useReducer manages state using a reducer function and dispatched actions.

```jsx
const [tasks, dispatch] = useReducer(taskReducer, initialTasks);
```

### 2. Reducer Function

A reducer receives the current state and an action, then returns the updated state.

### 3. Dispatch Actions

- ADD_TASK
- TOGGLE_TASK
- DELETE_TASK

### 4. Component Communication

Passed dispatch as a prop to child components so they can update shared task state.

### 5. Derived State

Calculated total, completed, and pending tasks from the current task array.

## Project Structure

```text
day21-useReducer/
|-- components/
|   |-- TaskForm.jsx
|   |-- TaskItem.jsx
|   |-- TaskList.jsx
|-- reducers/
|   |-- taskReducer.js
|-- App.jsx
|-- App.css
|-- README.md
```

## Key Learning

- Difference between useState and useReducer
- Managing complex state with reducer functions
- Using dispatch() to trigger state updates
- Writing immutable state updates
- Breaking an application into reusable components
