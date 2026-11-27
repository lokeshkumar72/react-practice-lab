import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { theme } = useContext(ThemeContext);

  return (
    <nav className="navbar">
      <h2>React Context API</h2>
      <span>Current Theme: {theme}</span>
    </nav>
  );
}

export default Navbar;
