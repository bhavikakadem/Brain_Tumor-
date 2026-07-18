import React, { useEffect, useState } from "react";
import Web3 from "web3";
import MedicalResult from "../components/MedicalResult";
import MedicalContractABI from "../contracts/MedicalContractABI";

const MedicalApp = () => {
  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [result, setResult] = useState("");
  const [imageHash, setImageHash] = useState("");
  const [account, setAccount] = useState("");

  // ✅ USE ONLY THIS ADDRESS
  const contractAddress = "0x4a091db232f7492E827755DCF7CD80992056883C";

  useEffect(() => {
    const loadBlockchain = async () => {
      if (!window.ethereum) {
        alert("Install MetaMask");
        return;
      }

      const web3 = new Web3(window.ethereum);
      await window.ethereum.request({ method: "eth_requestAccounts" });
      const accounts = await web3.eth.getAccounts();
      setAccount(accounts[0]);

      const contract = new web3.eth.Contract(
        MedicalContractABI,
        contractAddress
      );

      const count = await contract.methods.getPatientsCount().call();

      if (count > 0) {
        const patient = await contract.methods.getPatient(count - 1).call();

        setPatientName(patient.name);
        setAge(patient.age);
        setGender(patient.gender);
        setResult(patient.result);
        setImageHash(patient.imageHash);
      }
    };

    loadBlockchain();
  }, []);

  const storeOnChain = async () => {
    try {
      const web3 = new Web3(window.ethereum);
      const contract = new web3.eth.Contract(
        MedicalContractABI,
        contractAddress
      );

      await contract.methods
        .storeFullRecord(
          patientName,
          Number(age),
          gender,
          result,
          imageHash
        )
        .send({ from: account });

      alert("Stored on Blockchain ✅");

    } catch (err) {
      console.error(err);
      alert("Transaction Failed ❌");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Medical Records Dashboard</h2>

      <input
        placeholder="Patient Name"
        value={patientName}
        onChange={(e) => setPatientName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <input
        placeholder="Gender"
        value={gender}
        onChange={(e) => setGender(e.target.value)}
      />

      <input
        placeholder="Result"
        value={result}
        onChange={(e) => setResult(e.target.value)}
      />

      <input
        placeholder="Image Hash"
        value={imageHash}
        onChange={(e) => setImageHash(e.target.value)}
      />

      <button onClick={storeOnChain}>Store on Blockchain</button>

      <MedicalResult imageHash={imageHash} result={result} />
    </div>
  );
};

export default MedicalApp;
