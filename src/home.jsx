import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Segoe UI", sans-serif;
        }

        body {
          min-height: 100vh;
          background: radial-gradient(circle at top, #f4f8ff, #dbe8ff, #c7dcff);
        }

        /* ===== NAVBAR ===== */
        .navbar {
          width: 100%;
          height: 70px;
          background: linear-gradient(90deg, #0d6efd, #0b5ed7);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 60px;
        }

        .brand {
          font-size: 22px;
          font-weight: 600;
          color: #ffffff;
        }

        .nav-links a {
          margin-left: 30px;
          text-decoration: none;
          color: #ffffff;
          font-weight: 500;
          transition: color 0.3s;
        }
        .nav-links a:hover {
          color: #ffd700;
        }

        /* ===== HERO ===== */
        .hero {
          width: 100%;
          min-height: calc(100vh - 70px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 40px 20px;
        }

        .hero h1 {
          font-size: 48px;
          color: #0b5ed7;
          margin-bottom: 15px;
          font-weight: 700;
          animation: fadeUp 0.9s ease forwards;
        }

        .tagline {
          font-size: 18px;
          color: #444;
          margin-bottom: 30px;
          animation: fadeUp 0.9s ease forwards;
          animation-delay: 0.1s;
        }

        .hero img {
          width: 250px;
          max-width: 80%;
          margin-bottom: 30px;
          border-radius: 15%;
          box-shadow: 0 8px 40px rgba(13, 110, 253, 0.25);
          animation: fadeUp 0.9s ease forwards;
          animation-delay: 0.2s;
        }

        .hero p {
          font-size: 18px;
          color: #222;
          max-width: 850px;
          line-height: 1.7;
          animation: fadeUp 0.9s ease forwards;
          animation-delay: 0.3s;
        }

        /* ===== ANIMATION ===== */
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="brand">Neuro Trust</div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/logout">Logout</Link>
        </div>
      </nav>

      {/* HERO */}
      <div className="hero">
        <h1>Welcome to Neuro Trust</h1>
        <span className="tagline">Trusted AI for Brain Health & Diagnosis</span>
        <img src="/logo.png" alt="Neuro Trust Logo" />
        <p>
          Neuro Trust is a secure and intelligent healthcare platform focused on
          accurate brain tumor detection, patient data protection, and reliable
          medical decision support using modern AI technologies.
        </p>
      </div>
    </>
  );
}
