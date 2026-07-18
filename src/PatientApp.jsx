import React, { useEffect, useState } from "react";
import Web3 from "web3";
import PatientResult from "../components/PatientResult";
import PatientContractABI from "../contracts/PatientContractABI.json";

const PatientApp = () => {
  const [patients, setPatients] = useState([]);
  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [result, setResult] = useState("");
  const [imageHash, setImageHash] = useState("");
  const [account, setAccount] = useState("");

  const contractAddress = "0x6d3Fa2c6CbAdF8078d92442845c60afA8f7bEba7";

  useEffect(() => {
    const loadBlockchain = async () => {
      if (!window.ethereum) return alert("Install MetaMask");

      const web3 = new Web3(window.ethereum);
      await window.ethereum.request({ method: "eth_requestAccounts" });
      const accounts = await web3.eth.getAccounts();
      setAccount(accounts[0]);

      const contract = new web3.eth.Contract(PatientContractABI, contractAddress);
      await fetchMyPatients(contract, accounts[0]);
    };

    loadBlockchain();
  }, []);

  const fetchMyPatients = async (contract, myAccount) => {
    try {
      const count = await contract.methods.getPatientsCount().call();
      const records = [];

      for (let i = 0; i < count; i++) {
        const p = await contract.methods.getPatient(i).call();

        // Only fetch records belonging to this account
        if (p[0].toLowerCase() === myAccount.toLowerCase()) {
          records.push({
            name: p[1],
            age: Number(p[2]),
            gender: p[3],
            result: p[4],
            imageHash: p[5],
            timestamp: Number(p[6]),
          });
        }
      }

      setPatients(records);
    } catch (err) {
      console.error("Fetch patients error:", err);
    }
  };

  const storeOnChain = async () => {
    try {
      const web3 = new Web3(window.ethereum);
      const contract = new web3.eth.Contract(PatientContractABI, contractAddress);

      await contract.methods
        .storeFullRecord(patientName, Number(age), gender, result, imageHash)
        .send({ from: account, gas: 300000 });

      alert("Stored on Blockchain ✅");

      // Refresh the records immediately
      await fetchMyPatients(contract, account);

      // Clear the input fields
      setPatientName("");
      setAge("");
      setGender("");
      setResult("");
      setImageHash("");
    } catch (err) {
      console.error(err);
      alert("Transaction Failed ❌");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Medical Records Dashboard</h2>

      <div style={{ marginBottom: "20px" }}>
        <input placeholder="Patient Name" value={patientName} onChange={(e) => setPatientName(e.target.value)} />
        <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
        <input placeholder="Gender" value={gender} onChange={(e) => setGender(e.target.value)} />
        <input placeholder="Result" value={result} onChange={(e) => setResult(e.target.value)} />
        <input placeholder="Image Hash" value={imageHash} onChange={(e) => setImageHash(e.target.value)} />
        <button onClick={storeOnChain} style={{ marginTop: "10px" }}>Store on Blockchain</button>
      </div>

      <h3>My Records:</h3>
      {patients.length === 0 ? (
        <p>No records found.</p>
      ) : (
        patients.map((p, i) => (
          <div key={i} style={{ marginBottom: "20px", padding: "15px", border: "1px solid #ccc", borderRadius: "12px" }}>
            <p><b>Name:</b> {p.name}</p>
            <p><b>Age:</b> {p.age}</p>
            <p><b>Gender:</b> {p.gender}</p>
            <p><b>Result:</b> <span style={{ color: p.result === "Tumor" ? "red" : "green", fontWeight: "bold" }}>{p.result}</span></p>
            <p><b>Stored At:</b> {new Date(p.timestamp * 1000).toLocaleString()}</p>
            <p><b>Image Hash:</b> {p.imageHash}</p>

            <PatientResult imageHash={p.imageHash} result={p.result} />
          </div>
        ))
      )}
    </div>
  );
};

export default PatientApp;
