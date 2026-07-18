import { Routes, Route } from "react-router-dom";
import React from "react";

import Home from "./home";
import LoginChoice from "./LoginChoice";
import RegisterChoice from "./RegisterChoice";
import DoctorLogin from "./DoctorLogin";
import PatientLogin from "./PatientLogin";
import DoctorRegister from "./DoctorRegister";
import PatientRegister from "./PatientRegister";
import DoctorDashboard from "./DoctorDashboard";
import PatientDashboard from "./PatientDashboard";
import MedicalResult from "./components/MedicalResult"; // Blockchain DApp route
import Analytics from "./analytics";
import DoctorBlockchain from "./blockchain";
import PatientBlockchain from "./patientblockchain";

import PatientResult from "./components/PatientResult"; 



function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginChoice />} />
      <Route path="/register" element={<RegisterChoice />} />
      <Route path="/login/doctor" element={<DoctorLogin />} />
      <Route path="/login/patient" element={<PatientLogin />} />
      <Route path="/register/doctor" element={<DoctorRegister />} />
      <Route path="/register/patient" element={<PatientRegister />} />
      <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
      <Route path="/patient/dashboard" element={<PatientDashboard />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/blockchain" element={<DoctorBlockchain />} />
     <Route path="/patientblockchain" element={<PatientBlockchain />}/>





      {/* NEW Blockchain DApp route */}
      <Route path="/medical-result" element={<MedicalResult />} />
      <Route path="/patient-result" element={<PatientResult />} />
    </Routes>
  );
}

export default App;
