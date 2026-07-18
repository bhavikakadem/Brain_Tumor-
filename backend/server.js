const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// ------------------ MYSQL CONNECTION ------------------
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Bhavi@93045",
  database: "brain_portal",
  port: 3306,
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection error:", err);
    return;
  }
  console.log("Connected to MySQL");
});

// ------------------ DOCTOR REGISTER ------------------
app.post("/register/doctor", (req, res) => {
  const { name, email, password, hospital, specialization, location } = req.body;

  const sql =
    "INSERT INTO doctors (full_name, email, password, hospital_name, specialization, location) VALUES (?, ?, ?, ?, ?, ?)";

  db.query(
    sql,
    [name, email, password, hospital, specialization, location],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "DB failed" });
      }
      res.json({ message: "Doctor registered successfully" });
    }
  );
});

// ------------------ PATIENT REGISTER ------------------
app.post("/register/patient", (req, res) => {
  const { name, email, password, age, gender, location } = req.body;

  const sql =
    "INSERT INTO patients (full_name, email, password, age, gender, location) VALUES (?, ?, ?, ?, ?, ?)";

  db.query(
    sql,
    [name, email, password, age, gender, location],
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "DB failed" });
      }
      res.json({ message: "Patient registered successfully" });
    }
  );
});

// // ------------------ ADD RECORD (FROM DOCTOR FORM) ------------------
// // ------------------ ADD RECORD (FROM DOCTOR FORM) ------------------
// app.post("/upload-mri", async (req, res) => {
//   const { doctorId, patientId } = req.body;
//   const file = req.files.file;

//   //  Predict tumor
//   const prediction = await detectTumor(file); // returns 'Tumor' or 'No Tumor'

//   //  Store in DB
//   const sql =
//     "INSERT INTO patient_records (patient_id, doctor_id, result) VALUES (?, ?, ?)";
//   db.query(sql, [patientId, doctorId, prediction], (err) => {
//     if (err) {
//       console.error(err);
//       return res.status(500).json({ message: "DB failed" });
//     }


  

// ------------------ SERVER START ------------------
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
