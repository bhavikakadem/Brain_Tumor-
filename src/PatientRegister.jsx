import Navbar from "./navbar";
import { useNavigate } from "react-router-dom";
import "./index.css";

export default function PatientRegister() {
  const navigate = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault();

  const data = {
    name: e.target[0].value,
    email: e.target[1].value,
    password: e.target[2].value,
    age: e.target[3].value,
    gender: e.target[4].value,
    location: e.target[5].value,
  };

  // Frontend validation: check if any field is empty
  for (let key in data) {
    if (!data[key]) {
      alert(`Please fill in your ${key}`);
      return;
    }
  }

  try {
    const res = await fetch("http://localhost:5000/register/patient", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const message = await res.text();
    alert(message);

    if (res.ok) navigate("/login/patient");
  } catch (err) {
    console.error(err);
    alert("Error connecting to server!");
  }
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

        {/* Right: Form */}
        <div className="register-right">
          <h1>Patient Registration</h1>
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <input type="text" placeholder="Age" required />
            <input type="text" placeholder="Gender" required />
            <input type="text" placeholder="Location" required />
            <button type="submit">Register</button>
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

        /* Left side */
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
          align-items: center; /* center text + image */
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

        /* Right side form — NO CARD */
        .register-right {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 40px 60px;
          background: #eef4ff; /* match page bg */
          border-radius: 0;
          box-shadow: none;
        }

        .register-right h1 {
          margin-bottom: 25px;
          color: #0b5ed7;
        }

        .register-right form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        input {
          padding: 14px 16px;
          font-size: 1rem;
          border-radius: 8px;
          border: 1px solid #ccc;
          outline: none;
          background-color: #fff;
          color: #222;
        }

        input:focus {
          border-color: #0b5ed7;
          box-shadow: 0 0 4px rgba(11,94,215,0.25);
        }

        button {
          padding: 14px;
          font-size: 1.1rem;
          font-weight: 600;
          color: #fff;
          background: #0b5ed7;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }

        button:hover {
          background: #0941a3;
        }

        /* Responsive for mobile */
        @media (max-width: 900px) {
          .register-page {
            flex-direction: column;
            height: auto;
            overflow: auto;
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
          }

          .register-right h1 {
            font-size: 1.8rem;
          }
        }
      `}</style>
    </>
  );
}
