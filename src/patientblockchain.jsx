import React, { useEffect, useState } from "react";
import Web3 from "web3";
import PatientContractABI from "./contracts/PatientContractABI.json";
import { useNavigate } from "react-router-dom";

/* ================================
   Force Sepolia Network
================================ */
const switchToSepolia = async () => {
  const sepoliaChainId = "0xaa36a7"; // Sepolia
  try {
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: sepoliaChainId }],
    });
  } catch (error) {
    if (error.code === 4902) {
      await window.ethereum.request({
        method: "wallet_addEthereumChain",
        params: [
          {
            chainId: sepoliaChainId,
            chainName: "Sepolia Test Network",
            nativeCurrency: { name: "Sepolia ETH", symbol: "ETH", decimals: 18 },
            rpcUrls: ["https://rpc.sepolia.org"],
            blockExplorerUrls: ["https://sepolia.etherscan.io"],
          },
        ],
      });
    }
  }
};

export default function PatientBlockchain() {
  const navigate = useNavigate();
  const [account, setAccount] = useState("");
  const [records, setRecords] = useState([]);
  const contractAddress = "0x6d3Fa2c6CbAdF8078d92442845c60afA8f7bEba7";

  /* ================================
     Load Patient Records
  ================================ */
  const loadRecords = async () => {
  try {
    if (!window.ethereum) {
      alert("Please install MetaMask!");
      return;
    }

    const web3 = new Web3(window.ethereum);
    await window.ethereum.request({ method: "eth_requestAccounts" });
    const accounts = await web3.eth.getAccounts();
    const account = accounts[0];

    const contract = new web3.eth.Contract(
      PatientContractABI,
      contractAddress
    );

    const count = await contract.methods.getPatientsCount().call();

    const allRecords = [];
    for (let i = 0; i < count; i++) {
      const p = await contract.methods.getPatient(i).call();

      // Show records belonging to this account
      if (p[0].toLowerCase() === account.toLowerCase()) {
        allRecords.push({
          name: p[1],
          age: Number(p[2]),
          gender: p[3],
          result: p[4],
          imageHash: p[5],
          timestamp: Number(p[6]),
        });
      }
    }

    setRecords(allRecords);
  } catch (err) {
    console.error("Error loading blockchain data:", err);
  }
};

  useEffect(() => {
    loadRecords();
  }, []);

  return (
    <>
      {/* ---------- NAVBAR ---------- */}
      <nav className="navbar">
        <h2>PatientPortal</h2>
        <div className="navbar-links">
          <span onClick={() => navigate("/")}>Home</span>
          <span onClick={() => navigate("/blockchain")}>Blockchain</span>
          <span onClick={() => navigate("/logout")}>Logout</span>
        </div>
      </nav>

      {/* ---------- PAGE ---------- */}
      <div className="split-container">
        {/* LEFT */}
        <div className="left-section">
          <h1>Blockchain Records</h1>
          <img src="/blockchain.png" alt="Blockchain" />
        </div>

        {/* RIGHT */}
        <div className="right-section">
          <h1>Decoded Blockchain Data</h1>

          {records.length === 0 && <p className="empty">No records found.</p>}

          {records.map((p, i) => (
            <div key={i} className="data-card">
              <p><b>Name:</b> {p.name}</p>
              <p><b>Age:</b> {p.age}</p>
              <p><b>Gender:</b> {p.gender}</p>
              <p className={p.result === "Tumor" ? "danger" : "safe"}>
                <b>Result:</b> {p.result}
              </p>
              <p>
                <b>Stored At:</b>{" "}
                {p.timestamp ? new Date(p.timestamp * 1000).toLocaleString() : "N/A"}
              </p>
              <p className="hash"><b>Image Hash:</b><br />{p.imageHash}</p>
            </div>
          ))}
        </div>
      </div>
      {/* STYLES */}
      <style>{`
        body {
          margin: 0;
          font-family: "Segoe UI", sans-serif;
          background: linear-gradient(135deg, #eef2ff, #e0e7ff);
          overflow: hidden;
        }

        .navbar {
          height: 70px;
         background: #0b5ed7;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 40px;
          color: white;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }

        .navbar-links span {
          margin-left: 22px;
          cursor: pointer;
          font-weight: 500;
        }

        .split-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          height: calc(100vh - 70px);
          overflow: hidden;
        }

        .left-section {
          background: linear-gradient(160deg, #ede9fe, #dbeafe);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px;
          height: calc(100vh - 70px);
        }

        .left-section h1 {
          color: #5b21b6;
          margin-bottom: 25px;
          font-size: 34px;
        }

        .left-section img {
          width: 90%;
          max-width: 520px;
          border-radius: 22px;
          box-shadow: 0 18px 45px rgba(0,0,0,0.35);
        }

        .right-section {
          padding: 50px 60px;
          overflow-y: auto;
          height: calc(100vh - 70px);
        }

        .right-section h1 {
          font-size: 30px;
          color: #312e81;
          margin-bottom: 25px;
        }

        .data-card {
          background: linear-gradient(135deg, #7c3aed, #5b21b6);
          color: white;
          padding: 20px 24px;
          border-radius: 18px;
          box-shadow: 0 10px 28px rgba(0,0,0,0.25);
          margin-bottom: 18px;
          font-size: 14px;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .data-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 32px rgba(0,0,0,0.3);
        }

        .danger {
          color: #fecaca;
          font-weight: 700;
        }

        .safe {
          color: #bbf7d0;
          font-weight: 700;
        }

        .hash {
          font-size: 11px;
          opacity: 0.9;
          word-break: break-all;
          margin-top: 8px;
        }

        .empty {
          color: #555;
          font-size: 15px;
        }

        @media (max-width: 900px) {
          .split-container {
            grid-template-columns: 1fr;
            height: auto;
          }

          body {
            overflow: auto;
          }

          .right-section {
            height: auto;
            overflow: visible;
          }
        }
      `}</style>
    </>
  );
}
