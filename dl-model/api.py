from flask import Flask, request, jsonify
from flask_cors import CORS
import torch
from transformers import ViTForImageClassification, ViTImageProcessor
from PIL import Image
import io

app = Flask(__name__)
CORS(app)   # 🔥 REQUIRED FOR REACT

# ----------------------------
# LOAD MODEL
# ----------------------------
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

processor = ViTImageProcessor.from_pretrained(
    "google/vit-base-patch16-224"
)

model = ViTForImageClassification.from_pretrained(
    "google/vit-base-patch16-224",
    num_labels=2,
    ignore_mismatched_sizes=True
)

model.load_state_dict(
    torch.load("model/vit_model.pth", map_location=device)
)

model.to(device)
model.eval()

classes = ["No Tumor", "Tumor"]

# ----------------------------
# PREDICT API
# ----------------------------
@app.route("/predict", methods=["POST"])
def predict():
    try:
        if "file" not in request.files:
            return jsonify({"error": "No file uploaded"}), 400

        file = request.files["file"]

        image = Image.open(io.BytesIO(file.read())).convert("RGB")

        inputs = processor(images=image, return_tensors="pt")
        inputs = {k: v.to(device) for k, v in inputs.items()}

        with torch.no_grad():
            outputs = model(**inputs)
            preds = torch.argmax(outputs.logits, dim=1).item()

        prediction = classes[preds]

        return jsonify({
            "prediction": prediction
        })

    except Exception as e:
        print("DL ERROR:", e)
        return jsonify({"error": "DL Prediction Failed"}), 500


# ----------------------------
# TEST API
# ----------------------------
@app.route("/test", methods=["GET"])
def test():
    return jsonify({"message": "Backend works!"})


# ----------------------------
# RUN SERVER
# ----------------------------
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
