import ErrorBoundary from "./components/ErrorBoundary";
import ApiSection from "./components/ApiSection";
import FormValidation from "./components/FormValidation";
import ErrorBoundaryTest from "./components/ErrorBoundaryTest";
import "./App.css";

function App() {
  return (
    <ErrorBoundary>
      <main className="app-container">
        <header className="app-header">
          <span className="day-label">REACT PRACTICE LAB - DAY 24</span>
          <h1>Error Handling Dashboard</h1>
          <p>
            Learn how to handle unexpected errors, API failures, and invalid
            form data in React.
          </p>
        </header>
        <ApiSection />
        <FormValidation />
        <ErrorBoundaryTest />
        <footer className="app-footer">
          Built while learning React Error Handling.
        </footer>
      </main>
    </ErrorBoundary>
  );
}

export default App;
