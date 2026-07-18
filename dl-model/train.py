# train.py
import torch
from torch.utils.data import Dataset, DataLoader
from torch.nn import CrossEntropyLoss
from torch.optim import Adam
from transformers import ViTForImageClassification, ViTImageProcessor
from PIL import Image
import os

# -----------------------------
# Dataset class
# -----------------------------
class MRIDataset(Dataset):
    def __init__(self, path, processor):
        self.files = []
        self.processor = processor
        for label, folder in enumerate(["no_tumor", "tumor"]):
            folder_path = os.path.join(path, folder)
            if os.path.exists(folder_path):
                for img in os.listdir(folder_path):
                    if img.endswith((".jpg", ".png", ".jpeg")):
                        self.files.append((os.path.join(folder_path, img), label))

    def __len__(self):
        return len(self.files)

    def __getitem__(self, idx):
        img_path, label = self.files[idx]
        image = Image.open(img_path).convert("RGB")
        inputs = self.processor(images=image, return_tensors="pt")
        return inputs["pixel_values"].squeeze(0), label

# -----------------------------
# Paths
# -----------------------------
train_path = "../dataset/train"

# -----------------------------
# Processor and Model
# -----------------------------
processor = ViTImageProcessor.from_pretrained("google/vit-base-patch16-224")

# Fix for pre-trained classifier mismatch
model = ViTForImageClassification.from_pretrained(
    "google/vit-base-patch16-224",
    num_labels=2,
    ignore_mismatched_sizes=True  # <- Important fix
)

# -----------------------------
# DataLoader
# -----------------------------
train_dataset = MRIDataset(train_path, processor)
train_loader = DataLoader(train_dataset, batch_size=4, shuffle=True)

# -----------------------------
# Optimizer & Loss
# -----------------------------
optimizer = Adam(model.parameters(), lr=2e-5)
loss_fn = CrossEntropyLoss()

# -----------------------------
# Training
# -----------------------------
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model.to(device)

epochs = 5  # Change later for better accuracy

for epoch in range(epochs):
    model.train()
    total_loss = 0
    for images, labels in train_loader:
        images = images.to(device)
        labels = labels.to(device)

        outputs = model(pixel_values=images)
        loss = loss_fn(outputs.logits, labels)

        optimizer.zero_grad()
        loss.backward()
        optimizer.step()

        total_loss += loss.item()

    print(f"Epoch {epoch+1}/{epochs}, Loss: {total_loss/len(train_loader):.4f}")

# -----------------------------
# Save model
# -----------------------------
os.makedirs("model", exist_ok=True)
torch.save(model.state_dict(), "model/vit_model.pth")
print("Training complete, model saved at model/vit_model.pth 🚀")
