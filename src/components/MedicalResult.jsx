import React, { useState, useEffect } from "react";
import Web3 from "web3";
import MedicalResult from "../components/MedicalResult";
import MedicalContractABI from "../contracts/MedicalContractABI";

const MedicalApp = () => {
  const [imageHash, setImageHash] = useState("");
  const [result, setResult] = useState("");
  const [account, setAccount] = useState("");

  const contractAddress = "0x4a091db232f7492E827755DCF7CD80992056883C"; // replace with Remix deployed address

  useEffect(() => {
    const load = async () => {
      if (window.ethereum) {
        const web3 = new Web3(window.ethereum);
        await window.ethereum.enable();
        const accounts = await web3.eth.getAccounts();
        setAccount(accounts[0]);

        const contract = new web3.eth.Contract(MedicalContractABI, contractAddress);
        const storedHash = await contract.methods.imageHash().call();
        const storedResult = await contract.methods.result().call();

        setImageHash(storedHash);
        setResult(storedResult);
      } else {
        alert("Please install MetaMask!");
      }
    };
    load();
  }, []);

  const storeOnChain = async () => {
    if (window.ethereum) {
      const web3 = new Web3(window.ethereum);
      const contract = new web3.eth.Contract(MedicalContractABI, contractAddress);

      await contract.methods
  .storeFullRecord(
    patientName,
    Number(age),
    gender,
    result,
    imageHash
  )
  .send({ from: account, gas: 300000 });

      alert("Stored on blockchain ✅");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Medical Records App</h1>

      <div>
        <label>Image Hash:</label>
        <input
          type="text"
          value={imageHash}
          onChange={(e) => setImageHash(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
      </div>

      <div>
        <label>Result:</label>
        <input
          type="text"
          value={result}
          onChange={(e) => setResult(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
      </div>

      <button onClick={storeOnChain} style={{ marginTop: "10px" }}>
        Store on Blockchain
      </button>

      <MedicalResult imageHash={imageHash} result={result} />
    </div>
  );
};

export default MedicalApp;
