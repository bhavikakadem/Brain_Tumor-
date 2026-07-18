import Navbar from "./navbar";
import { useNavigate } from "react-router-dom";
import "./index.css";

export default function PatientLogin() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Patient logged in successfully!");
    // Navigate to patient dashboard or home
    navigate("/patient/dashboard");
  };

  return (
    <>
      <Navbar />

      <div className="register-page">
        {/* Left: Patient image + header */}
        <div className="register-left">
          <div className="image-container">
            <h2>Let's Begin Your Journey</h2>
            <img src="/patient.png" alt="Patient" />
          </div>
        </div>

        {/* Right: Login Form */}
        <div className="register-right">
          <h1>Patient Login</h1>
          <form onSubmit={handleLogin}>
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Login</button>
          </form>
        </div>
      </div>

      <style>{`
        html, body {
          margin: 0;
          padding: 0;
          height: 100%;
          overflow: hidden;
          font-family: "Segoe UI", sans-serif;
        }

        .register-page {
          display: flex;
          height: calc(100vh - 70px);
          width: 100%;
          background: #eef4ff;
        }

        /* LEFT SIDE */
        .register-left {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #dbe8ff;
        }

        .image-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .image-container h2 {
          font-size: 2.5rem;
          color: #0b5ed7;
          margin-bottom: 20px;
        }

        .image-container img {
          width: 100%;
          max-width: 500px;
          border-radius: 15px;
          box-shadow: 0 10px 35px rgba(0,0,0,0.25);
        }

        /* RIGHT SIDE FORM — NO CARD */
        .register-right {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 40px 60px;
          background: #eef4ff;
          border-radius: 0;
          box-shadow: none;
          margin-right: 60px;
        }

        .register-right h1 {
          text-align: center;
          color: #0b5ed7;
          margin-bottom: 25px;
        }

        .register-right form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .register-right input {
          padding: 14px 16px;
          border-radius: 8px;
          border: 1px solid #ccc;
          outline: none;
          font-size: 1rem;
          background-color: #fff;
          color: #222;
        }

        .register-right input:focus {
          border-color: #0b5ed7;
          box-shadow: 0 0 5px rgba(11,94,215,0.3);
        }

        .register-right button {
          padding: 14px;
          font-size: 1.1rem;
          font-weight: 600;
          color: #fff;
          background: #0b5ed7;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.3s;
        }

        .register-right button:hover {
          background: #0941a3;
        }

        /* Responsive for mobile */
        @media (max-width: 900px) {
          .register-page {
            flex-direction: column;
            height: auto;
            padding: 20px;
          }

          .image-container img {
            max-width: 70%;
            margin-bottom: 15px;
          }

          .image-container h2 {
            font-size: 2rem;
            margin-bottom: 15px;
          }

          .register-right {
            width: 100%;
            padding: 30px 20px;
            margin-right: 0;
          }

          .register-right h1 {
            font-size: 1.8rem;
          }
        }
      `}</style>
    </>
  );
}
