import Web3 from "web3";
import PatientContractABI from "./contracts/PatientContractABI.json";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaFileUpload } from "react-icons/fa";

/* ================================
   Generate Image Hash
================================ */
const generateImageHash = async (file) => {
  if (!file) return null;
  const buffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
};

/* ================================
   Force Sepolia Network
================================ */
const switchToSepolia = async () => {
  const sepoliaChainId = "0xaa36a7"; // Sepolia chainId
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

export default function PatientDashboard() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");
  const [patients, setPatients] = useState([]);
  const [account, setAccount] = useState("");

  const contractAddress = "0x6d3Fa2c6CbAdF8078d92442845c60afA8f7bEba7";

  /* ================================
     Connect Wallet
  ================================ */
  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask");
      return;
    }
    await switchToSepolia();
    const web3 = new Web3(window.ethereum);
    const accounts = await web3.eth.getAccounts();
    setAccount(accounts[0]);
  };

  /* ================================
     Store Result on Blockchain
  ================================ */
  const storeOnBlockchain = async (predictionValue) => {
    try {
      if (!window.ethereum) {
        alert("Please install MetaMask");
        return;
      }

      await switchToSepolia();

      if (!file || !predictionValue) {
        alert("File or prediction missing");
        return;
      }

      const web3 = new Web3(window.ethereum);
      const accounts = await web3.eth.getAccounts();
      setAccount(accounts[0]);

      const chainId = await window.ethereum.request({ method: "eth_chainId" });
      if (chainId !== "0xaa36a7") {
        alert("Please switch MetaMask to Sepolia network");
        return;
      }

      const contract = new web3.eth.Contract(PatientContractABI, contractAddress);

      const imageHash = await generateImageHash(file);
      if (!imageHash) {
        alert("Image hash generation failed");
        return;
      }

      console.log("Sending to blockchain:", { name, age, gender, predictionValue, imageHash });

      await contract.methods
        .storeFullRecord(name, Number(age), gender, predictionValue, imageHash)
        .send({ from: accounts[0], gas: 300000 });

      alert("✅ Patient record stored on Blockchain");

      // Add record to session storage for local tracking
      const newRecord = { name, age, gender, result: predictionValue, imageHash };
      const previousRecords = JSON.parse(sessionStorage.getItem("records") || "[]");
      const updatedRecords = [...previousRecords, newRecord];
      sessionStorage.setItem("records", JSON.stringify(updatedRecords));

      await fetchMyPatients(contract);

      // Optionally navigate to another page
      navigate("/patientblockchain", { state: { records: updatedRecords } });
    } catch (err) {
      console.error("Blockchain error:", err);
      alert("❌ Blockchain transaction failed");
    }
  };

  /* ================================
     Fetch Patient Records from Blockchain
  ================================ */
const fetchMyPatients = async (contractInstance) => {
  try {
    const count = await contractInstance.methods.getPatientsCount().call();
    const list = [];

    for (let i = 0; i < count; i++) {
      const p = await contractInstance.methods.getPatient(i).call();

      // Only show records of the logged-in patient
      if (p[0].toLowerCase() === account.toLowerCase()) {
        list.push({
          name: p[1],
          age: Number(p[2]),
          gender: p[3],
          result: p[4],
          imageHash: p[5],
          timestamp: Number(p[6]),
        });
      }
    }
setPatients(list);

    } catch (err) {
      console.error("Fetch patients error:", err);
    }
  };

  /* ================================
     On Page Load
  ================================ */
  useEffect(() => {
    if (!window.ethereum) return;

    (async () => {
      await switchToSepolia();
      await window.ethereum.request({ method: "eth_requestAccounts" });

      const web3 = new Web3(window.ethereum);
      const accounts = await web3.eth.getAccounts();
      setAccount(accounts[0]);

      const contract = new web3.eth.Contract(PatientContractABI, contractAddress);
      await fetchMyPatients(contract);
    })();
  }, []);

  /* ================================
     Validate Form Fields
  ================================ */
  const allFieldsFilled = () => {
    return name.trim() !== "" && age !== "" && gender !== "" && file instanceof File;
  };

  /* ================================
     Detect Tumor (Backend call)
  ================================ */
  const handleDetect = async (e) => {
    e.preventDefault();

    if (!allFieldsFilled()) {
      alert("Fill all details");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const text = await response.text();
        console.error("Backend error:", text);
        setResult("DL Server Error");
        return;
      }

      const data = await response.json();
      console.log("DL response:", data);

      if (data.prediction) {
        setResult(data.prediction);
        await storeOnBlockchain(data.prediction);
      } else {
        setResult("Prediction failed");
      }
    } catch (error) {
      console.error("Fetch failed:", error);
      setResult("Server not reachable");
    }
  };
  return (
    <>
      {/* ---------- NAVBAR ---------- */}
      <nav className="navbar">
        <h2>PatientPortal</h2>
        <div className="navbar-links">
          <span onClick={() => navigate("/")}>Home</span>
          <span onClick={() => navigate("/patientblockchain")}>Blockchain</span>
          <span onClick={() => navigate("/logout")}>Logout</span>
        </div>
      </nav>

      {/* ---------- PAGE ---------- */}
      <div className="register-page">
        {/* LEFT */}
        <div className="register-left">
          <div className="image-container">
            <h2>Let's Study</h2>
            <img src="/detect.jpg" alt="Brain MRI" />
          </div>
        </div>

        {/* RIGHT */}
        <div className="register-right">
          <h1>Patient Dashboard</h1>

          <form onSubmit={handleDetect}>
            <input
              type="text"
              placeholder="Patient Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <select value={age} onChange={(e) => setAge(e.target.value)}>
              <option value="">Age</option>
              {[...Array(100)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>

            <select value={gender} onChange={(e) => setGender(e.target.value)}>
              <option value="">Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <label className="file-input-label">
              <FaFileUpload />
              {file ? file.name : "Choose File"}
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </label>

            <button type="submit">Detect Tumor</button>
          </form>

          {result && <div className="result-text">Result: {result}</div>}
        </div>
      </div>

      {/* ---------- STYLES ---------- */}
      <style>{`
        html, body {
          margin: 0;
          padding: 0;
          height: 100%;
          overflow: hidden;
          font-family: "Segoe UI", sans-serif;
        }

        .navbar {
          height: 70px;
          background: #0b5ed7;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 40px;
          color: white;
        }

        .navbar-links span {
          margin-left: 22px;
          cursor: pointer;
          font-weight: 500;
        }

        .register-page {
          display: flex;
          height: calc(100vh - 70px);
          background: #eef4ff;
        }

        .register-left {
          flex: 1;
          background: #dbe8ff;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .image-container h2 {
          color: #0b5ed7;
          font-size: 2.5rem;
          margin-bottom: 20px;
          text-align: center;
        }

        .image-container img {
          width: 85%;
          max-width: 420px;
          border-radius: 15px;
          box-shadow: 0 10px 35px rgba(0,0,0,0.25);
        }

        .register-right {
          flex: 1;
          padding: 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .register-right h1 {
          color: #0b5ed7;
          font-size: 2.6rem;
          margin-bottom: 30px;
        }

        form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        input, select {
          padding: 14px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 1rem;
        }

        .file-input-label {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 14px;
          border-radius: 8px;
          border: 1px solid #ccc;
          cursor: pointer;
          background: white;
        }

        button {
          margin-top: 10px;
          padding: 15px;
          font-size: 1.1rem;
          font-weight: 700;
          background: #0b5ed7;
          color: white;
          border: none;
          border-radius: 10px;
          cursor: pointer;
        }

        .result-text {
          margin-top: 20px;
          font-size: 1.15rem;
          font-weight: 600;
          color: #0b5ed7;
        }

        @media (max-width: 900px) {
          .register-page {
            flex-direction: column;
            height: auto;
          }
        }
      `}</style>
    </>
  );
}
