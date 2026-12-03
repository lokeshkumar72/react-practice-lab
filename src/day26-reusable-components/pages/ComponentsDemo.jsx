import { useState } from "react";
import {
  Button,
  Card,
  Alert,
  Input,
  ProfileCard,
} from "../components";

function ComponentsDemo() {
  const [name, setName] = useState("Lokesh Kumar Singh");
  const [email, setEmail] = useState("lokesh@example.com");
  const [alertVisible, setAlertVisible] = useState(true);

  const handleSubmit = (event) => {
    event.preventDefault();
    setAlertVisible(true);
  };

  return (
    <main className="demo-page">
      <header className="demo-header">
        <h1>Reusable Components Library</h1>
        <p>Day 26 - React Practice Lab</p>
      </header>

      <section className="demo-section">
        <h2>1. Button Components</h2>

        <div className="demo-row">
          <Button onClick={() => alert("Primary button clicked!")}>
            Primary
          </Button>

          <Button variant="secondary">Secondary</Button>
          <Button variant="success">Success</Button>
          <Button variant="danger">Danger</Button>
          <Button size="small">Small</Button>
          <Button size="large">Large</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>

      <section className="demo-section">
        <h2>2. Card Component</h2>

        <div className="demo-grid">
          <Card title="React Development">
            <p>Build reusable and maintainable user interfaces.</p>
          </Card>

          <Card title="Component Reusability">
            <p>Write once and use components throughout your application.</p>
          </Card>
        </div>
      </section>

      <section className="demo-section">
        <h2>3. Alert Components</h2>

        {alertVisible && (
          <Alert
            type="success"
            onClose={() => setAlertVisible(false)}
          >
            Your operation was completed successfully!
          </Alert>
        )}

        <Alert type="error">Something went wrong.</Alert>
        <Alert type="warning">Please check your information.</Alert>
        <Alert type="info">Welcome to Day 26!</Alert>
      </section>

      <section className="demo-section">
        <h2>4. Reusable Input Component</h2>

        <Card title="User Information">
          <form onSubmit={handleSubmit} className="demo-form">
            <Input
              label="Full Name"
              name="name"
              placeholder="Enter your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />

            <Input
              label="Email Address"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <Button type="submit">Submit Details</Button>
          </form>
        </Card>
      </section>

      <section className="demo-section">
        <h2>5. Profile Card Component</h2>

        <ProfileCard
          name="Lokesh Kumar Singh"
          role="Full Stack Developer"
          email="lokeshbsr544@gmail.com"
        />
      </section>
    </main>
  );
}

export default ComponentsDemo;
