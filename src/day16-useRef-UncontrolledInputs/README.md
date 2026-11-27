# Day 16 – useRef & Uncontrolled Inputs in React ⚛️

This day focuses on understanding the `useRef` hook and how it is used for:

- Storing mutable values
- Accessing DOM elements
- Handling uncontrolled form inputs

These concepts help improve performance by avoiding unnecessary re-renders.

---

## 🔹 Topics Covered

### 1️⃣ useRef – Basic Example

- Stores a mutable value (`count`).
- Updating `.current` does NOT trigger a re-render.

📄 File: `UseRefBasic.jsx`

### 2️⃣ useRef – Accessing DOM Elements

- Directly accesses DOM elements.
- Allows focusing an input programmatically.
- Useful for managing focus and other DOM interactions.

📄 File: `UseRefFocus.jsx`

### 3️⃣ Uncontrolled Inputs

- Uses `useRef` to access input values.
- Does not require React state for every keystroke.
- Useful for simple forms.

📄 File: `UncontrolledInput.jsx`

---

## 🎯 Key Learnings

- `useRef` stores values between renders.
- Changing `.current` does not trigger a re-render.
- Refs can access DOM elements directly.
- Uncontrolled inputs can be managed using refs.

## 💡 Practice Challenge

Create a form using uncontrolled inputs and use refs to retrieve the entered name and email when the user submits the form.
