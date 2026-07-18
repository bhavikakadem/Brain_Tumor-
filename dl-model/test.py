from flask import Flask, request, jsonify
from flask_cors import CORS
import torch
from transformers import ViTForImageClassification, ViTImageProcessor
from PIL import Image
import os

app = Flask(__name__)
CORS(app)  # allow requests from frontend

# Load trained model
processor = ViTImageProcessor.from_pretrained("google/vit-base-patch16-224")

model = ViTForImageClassification.from_pretrained(
    "google/vit-base-patch16-224",
    num_labels=2,
    ignore_mismatched_sizes=True
)
model.load_state_dict(torch.load("model/vit_model.pth", map_location=torch.device('cpu')))
model.eval()

classes = ["No Tumor", "Tumor"]

@app.route("/predict", methods=["POST"])
def predict():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]
    image = Image.open(file).convert("RGB")
    inputs = processor(images=image, return_tensors="pt")

    with torch.no_grad():
        outputs = model(pixel_values=inputs["pixel_values"])
        preds = torch.argmax(outputs.logits, dim=1).item()

    return jsonify({"prediction": classes[preds]})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
