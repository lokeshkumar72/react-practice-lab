import { useState } from "react";

function PasswordChallenge() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section>
      <h2>4. Show/Hide Password Challenge</h2>

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
      />

      <button
        type="button"
        onClick={() => setShowPassword((previous) => !previous)}
      >
        {showPassword ? "Hide Password" : "Show Password"}
      </button>
    </section>
  );
}

export default PasswordChallenge;
