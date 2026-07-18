import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Analytics() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const openCard = (data) => setSelected(data);

  return (
    <>
      {/* ---------- NAVBAR ---------- */}
      <nav className="navbar">
        <h2>Neuro Trust</h2>
        <div className="navbar-links">
          <span onClick={() => navigate("/")}>Home</span>
          <span onClick={() => navigate("/blockchain")}>Blockchain</span>
          <span onClick={() => navigate("/analytics")}>Analytics</span>
          <span onClick={() => navigate("/logout")}>Logout</span>
        </div>
      </nav>

      {/* ---------- PAGE ---------- */}
      <div className="analytics-page">

        {/* ================= VIT SECTION ================= */}
        <h1 className="main-heading">
          Brain Tumor Detection Using Vision Transformers
        </h1>
        <p className="subtitle">
          Performance evaluation of Vision Transformer model
        </p>

        {/* ---------- VIT ROW 1 ---------- */}
        <div className="row four">
          {[
            {
              title: "Accuracy",
              value: "96.4%",
              img: "/download (4).png",
              desc: "Overall correctness of ViT predictions"
            },
            {
              title: "Precision",
              value: "97.1%",
              img: "/download (6).png",
              desc: "Correct tumor predictions among detected cases"
            },
            {
              title: "Recall",
              value: "94.4%",
              img: "/download (7).png",
              desc: "Ability of ViT to detect tumor cases"
            },
            {
              title: "F1 Score",
              value: "95.7%",
              img: "/download (8).png",
              desc: "Balanced measure of precision and recall"
            }
          ].map((m, i) => (
            <div key={i} className="card" onClick={() => openCard(m)}>
              <div className="card-title">{m.title}</div>
              <div className="card-value">{m.value}</div>
              <div className="card-desc">{m.desc}</div>
              <div className="card-action">View</div>
            </div>
          ))}
        </div>

        {/* ---------- VIT ROW 2 ---------- */}
        <div className="row two">
          {[
            {
              title: "Loss Curve",
              img: "/download (5).png",
              desc: "Training and validation loss convergence of ViT"
            },
            {
              title: "Confusion Matrix",
              img: "/confusion_matrix.png",
              desc: "Detailed ViT classification breakdown"
            }
          ].map((m, i) => (
            <div key={i} className="card wide" onClick={() => openCard(m)}>
              <div className="card-title">{m.title}</div>
              <div className="card-desc">{m.desc}</div>
              <div className="card-action">View</div>
            </div>
          ))}
        </div>

        {/* ================= COMPARISON SECTION ================= */}
        <h1 className="main-heading" style={{ marginTop: "90px" }}>
         Brain Tumor Detection Using Convolutional Neural Networks
        </h1>
        <p className="subtitle">
        Performance evaluation of Convolutional Neural Networks Model

        </p>

        {/* ---------- CNN ROW 1 ---------- */}
        <div className="row four">
          {[
            {
              title: "Accuracy",
              value: "93.2%",
              img: "/Accuracy_comp.png",
              desc: "Overall classification accuracy of CNN"
            },
            {
              title: "Precision",
              value: "94.1%",
              img: "/Precision_comp.png",
              desc: "Correct tumor predictions by CNN"
            },
            {
              title: "Recall",
              value: "91.8%",
              img: "/Recall_comp.png",
              desc: "CNN’s ability to detect tumor cases"
            },
            {
              title: "F1 Score",
              value: "92.9%",
              img: "/f1_score_comp.png",
              desc: "Balanced precision and recall of CNN"
            }
          ].map((m, i) => (
            <div key={i} className="card" onClick={() => openCard(m)}>
              <div className="card-title">{m.title}</div>
              <div className="card-value">{m.value}</div>
              <div className="card-desc">{m.desc}</div>
              <div className="card-action">View</div>
            </div>
          ))}
        </div>

        {/* ---------- CNN ROW 2 ---------- */}
        <div className="row two">
          {[
            {
              title: "Loss Curve",
              img: "/Loss_comp.png",
              desc: "Training and validation loss convergence of CNN"
            },
            {
              title: "Confusion Matrix",
              img: "/confusion_matrix_comp.png",
              desc: "Detailed CNN classification breakdown"
            }
          ].map((m, i) => (
            <div key={i} className="card wide" onClick={() => openCard(m)}>
              <div className="card-title">{m.title}</div>
              <div className="card-desc">{m.desc}</div>
              <div className="card-action">View</div>
            </div>
          ))}
        </div>

        {/* ---------- IMAGE PREVIEW (COMMON) ---------- */}
        {selected && (
          <div className="image-preview">
            <h2>{selected.title}</h2>
            <img src={selected.img} alt={selected.title} />
            <p>{selected.desc}</p>
          </div>
        )}
      </div>

      {/* ---------- STYLES ---------- */}
      <style>{`
        body {
          margin: 0;
          font-family: "Segoe UI", sans-serif;
          background: #eef4ff;
        }

        .navbar {
          height: 70px;
          background: linear-gradient(90deg, #0b5ed7, #0d6efd);
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 40px;
          color: white;
        }

        .navbar-links span {
          margin-left: 22px;
          cursor: pointer;
        }

        .analytics-page {
          padding: 50px 80px;
        }

        .main-heading {
          text-align: center;
          font-size: 2.7rem;
          font-weight: 800;
          color: #0b5ed7;
          margin-bottom: 6px;
        }

        .subtitle {
          text-align: center;
          color: #555;
          margin-bottom: 55px;
        }

        .row {
          display: grid;
          gap: 26px;
          margin-bottom: 45px;
        }

        .row.four {
          grid-template-columns: repeat(4, 1fr);
        }

        .row.two {
          grid-template-columns: repeat(2, 1fr);
        }

        .card {
          background: #c9c7dc;
          padding: 28px 24px;
          border-radius: 20px;
          box-shadow: 0 12px 32px rgba(0,0,0,0.18);
          cursor: pointer;
          transition: all 0.3s ease;
          min-height: 220px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 45px rgba(0,0,0,0.28);
        }

        .card.wide {
          min-height: 200px;
        }

        .card-title {
          font-size: 1.05rem;
          font-weight: 700;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          color: #0b5ed7;
          margin-bottom: 10px;
        }

        .card-value {
          font-size: 2.4rem;
          font-weight: 800;
          color: #1f2d3d;
          margin-bottom: 10px;
        }

        .card-desc {
          font-size: 0.95rem;
          color: #333;
          max-width: 240px;
          margin-bottom: 14px;
        }

        .card-action {
          font-size: 0.95rem;
          font-weight: 600;
          color: #0b5ed7;
        }

        .image-preview {
          background: white;
          padding: 42px;
          border-radius: 24px;
          box-shadow: 0 18px 45px rgba(0,0,0,0.25);
          text-align: center;
        }

        .image-preview img {
          max-width: 760px;
          width: 100%;
          border-radius: 14px;
          margin: 24px 0;
        }

        @media (max-width: 900px) {
          .row.four {
            grid-template-columns: repeat(2, 1fr);
          }
          .row.two {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
