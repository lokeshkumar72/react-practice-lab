import Counter from "./components/Counter";
import LoginForm from "./components/LoginForm";

function App() {
  return (
    <main style={{ padding: "30px", maxWidth: "700px", margin: "auto" }}>
      <h1>React Testing Lab</h1>
      <p>Day 28 - React Testing with Vitest</p>

      <hr />

      <Counter />

      <hr />

      <LoginForm />
    </main>
  );
}

export default App;
