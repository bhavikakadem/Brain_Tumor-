import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.brand}>Neuro Trust</h2>
      <div>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/login">Login</Link>
        <Link style={styles.link} to="/register">Register</Link>
        <Link style={styles.link} to="/">Logout</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    height: "70px",
    background: "linear-gradient(90deg,#0d6efd,#0b5ed7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 60px",
    color: "#fff"
  },
  brand: { margin: 0 },
  link: {
    color: "#fff",
    marginLeft: "25px",
    textDecoration: "none",
    fontWeight: "500"
  }
};
