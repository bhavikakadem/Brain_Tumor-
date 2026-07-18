import Navbar from "./navbar";
import { useNavigate } from "react-router-dom";
import "./index.css";

export default function LoginChoice() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      {/* Welcome text */}
      <div className="login-welcome">
        <h1>Welcome to Brain Tumor Detection Portal</h1>
        <p>
          Login as Doctor or Patient to upload MRI scans and get detection results
          securely stored on blockchain.
        </p>
      </div>

      {/* Cards */}
      <div className="login-container">
        {/* Doctor Login Card */}
        <div className="login-card" onClick={() => navigate("/login/doctor")}>
          <img src="/doctor.png" className="login-card-img" alt="Doctor" />
          <h3>Doctor Login</h3>
          <p className="login-card-text">
            Login as a Doctor to upload patients' MRI scans, view results, and securely store scans on blockchain.
          </p>
        </div>

        {/* Patient Login Card */}
        <div className="login-card" onClick={() => navigate("/login/patient")}>
          <img src="/patient.png" className="login-card-img" alt="Patient" />
          <h3>Patient Login</h3>
          <p className="login-card-text">
            Login as a Patient to upload your MRI scans, get tumor detection results, and keep your scans secure.
          </p>
        </div>
      </div>
    </>
  );
}
