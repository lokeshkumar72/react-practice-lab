// Initial task data
export const initialTasks = [
  {
    id: 1,
    title: "Learn useReducer Hook",
    completed: false,
  },
  {
    id: 2,
    title: "Build a Task Manager",
    completed: false,
  },
];

// Reducer function
function taskReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return [...state, action.payload];

    case "TOGGLE_TASK":
      return state.map((task) =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task,
      );

    case "DELETE_TASK":
      return state.filter((task) => task.id !== action.payload);

    default:
      return state;
  }
}

export default taskReducer;
