import Navbar from "./navbar";
import { useNavigate } from "react-router-dom";
import "./index.css";

export default function RegisterChoice() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      {/* Welcome text */}
      <div className="login-welcome">
        <h1>Welcome to Brain Tumor Detection Portal</h1>
        <p>Register as Doctor or Patient to start uploading MRI scans and get detection results securely stored on blockchain.</p>
      </div>

      {/* Cards */}
      <div className="login-container">
        {/* Doctor Register Card */}
        <div className="login-card" onClick={() => navigate("/register/doctor")}>
          <img src="/doctor.png" className="login-card-img" />
          <h3>Doctor Register</h3>
          <p className="login-card-text">
            Register as a Doctor to upload patients' MRI scans and view detection results.
          </p>
        </div>

        {/* Patient Register Card */}
        <div className="login-card" onClick={() => navigate("/register/patient")}>
          <img src="/patient.png" className="login-card-img" />
          <h3>Patient Register</h3>
          <p className="login-card-text">
            Register as a Patient to upload your MRI scans and see your detection results.
          </p>
        </div>
      </div>
    </>
  );
}
