import React, { useState, useEffect } from "react";
import Web3 from "web3";
import PatientResult from "../components/PatientResult";
import PatientContractABI from "../contracts/PatientContractABI.json";

const PatientApp = () => {
  const [patients, setPatients] = useState([]);
  const [account, setAccount] = useState("");

  const contractAddress = "0x6d3Fa2c6CbAdF8078d92442845c60afA8f7bEba7";

  useEffect(() => {
    const loadBlockchainData = async () => {
      if (!window.ethereum) {
        alert("Please install MetaMask!");
        return;
      }

      const web3 = new Web3(window.ethereum);
      await window.ethereum.request({ method: "eth_requestAccounts" });
      const accounts = await web3.eth.getAccounts();
      setAccount(accounts[0]);

      const contract = new web3.eth.Contract(PatientContractABI, contractAddress);
      const count = await contract.methods.getPatientsCount().call();

      const patientRecords = [];

      for (let i = 0; i < count; i++) {
        const p = await contract.methods.getPatient(i).call();

        // ✅ Only show records for the logged-in patient
        if (p[0].toLowerCase() === accounts[0].toLowerCase()) {
          patientRecords.push({
            name: p[1],
            age: Number(p[2]),
            gender: p[3],
            result: p[4],
            imageHash: p[5],
            timestamp: Number(p[6]),
          });
        }
      }

      setPatients(patientRecords);
    };

    loadBlockchainData();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Patient Dashboard</h1>

      {patients.length === 0 ? (
        <p>No records found.</p>
      ) : (
        patients.map((p, i) => (
          <div
            key={i}
            style={{
              marginBottom: "20px",
              padding: "20px",
              border: "1px solid #ccc",
              borderRadius: "12px",
              background: "#f3f4f6",
            }}
          >
            <p><b>Name:</b> {p.name}</p>
            <p><b>Age:</b> {p.age}</p>
            <p><b>Gender:</b> {p.gender}</p>
            <p>
              <b>Result:</b>{" "}
              <span style={{ color: p.result === "Tumor" ? "red" : "green", fontWeight: "bold" }}>
                {p.result}
              </span>
            </p>
            <p><b>Stored At:</b> {new Date(p.timestamp * 1000).toLocaleString()}</p>
            <p><b>Image Hash:</b> {p.imageHash}</p>

            {/* Optional: Display the image if you have IPFS or URL */}
            <PatientResult imageHash={p.imageHash} result={p.result} />
          </div>
        ))
      )}
    </div>
  );
};

export default PatientApp;
