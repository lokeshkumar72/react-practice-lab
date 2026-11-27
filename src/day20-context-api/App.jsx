
import { useContext } from "react";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";
import { ThemeContext, ThemeProvider } from "./context/ThemeContext";
import "./App.css";

function ThemeContent() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`app-container ${theme}`}>
      <Navbar />

      <main className="main-content">
        <h1>Welcome to React Context API</h1>
        <p>Learn how to share global state without prop drilling.</p>

        <ThemeToggle />
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ThemeContent />
    </ThemeProvider>
  );
}

export default App;
