"""Inference engine untuk Hybrid ResNet50 + LAB/ITA + LBP/GLCM (DermaMNIST-C).

Tidak ada training: memakai checkpoint final (head MLP + scaler) dan backbone
ResNet50 hasil fine-tune dari project CV. Path checkpoint dapat di-override
lewat environment variable RESNET_CHECKPOINT / HYBRID_CHECKPOINT.
"""
from __future__ import annotations

import io
import os
import sys
from pathlib import Path

import numpy as np
import torch
import torch.nn as nn
from PIL import Image

HERE = Path(__file__).resolve().parent
CLASS_CODES = ["akiec", "bcc", "bkl", "df", "mel", "nv", "vasc"]

CV_ROOT = Path(os.getenv("CV_ROOT", "C:/Users/MSI-GAMING/SEMESTER 5/Komputer Vision/deminist"))
if str(CV_ROOT) not in sys.path:
    sys.path.insert(0, str(CV_ROOT))

from src.features import extract_color_features, extract_texture_features  # noqa: E402
from src.models import build_resnet50  # noqa: E402
from src.preprocessing import build_eval_transform, INPUT_SIZE  # noqa: E402

RESNET_CHECKPOINT = Path(os.getenv("RESNET_CHECKPOINT", str(CV_ROOT / "models" / "resnet50_best.pt")))
HYBRID_CHECKPOINT = Path(os.getenv("HYBRID_CHECKPOINT", str(CV_ROOT / "models" / "hybrid_resnet50_final.pt")))


class MLPHead(nn.Module):
    def __init__(self, in_dim: int, hidden: int, *, dropout: float = 0.2, num_classes: int = 7):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(in_dim, hidden),
            nn.ReLU(),
            nn.Dropout(dropout),
            nn.Linear(hidden, num_classes),
        )

    def forward(self, inputs: torch.Tensor) -> torch.Tensor:
        return self.net(inputs)


class InferenceEngine:
    def __init__(self):
        if not RESNET_CHECKPOINT.exists():
            raise FileNotFoundError(f"Checkpoint ResNet50 tidak ditemukan: {RESNET_CHECKPOINT}")
        if not HYBRID_CHECKPOINT.exists():
            raise FileNotFoundError(f"Checkpoint hybrid tidak ditemukan: {HYBRID_CHECKPOINT}")

        self.device = torch.device("cpu")
        # backbone fine-tuned (eval) untuk embedding avgpool
        backbone_ckpt = torch.load(RESNET_CHECKPOINT, map_location="cpu", weights_only=False)
        self.backbone = build_resnet50(num_classes=7, pretrained=False)
        self.backbone.load_state_dict(backbone_ckpt["model_state_dict"])
        self.backbone.to(self.device).eval()

        hybrid_ckpt = torch.load(HYBRID_CHECKPOINT, map_location="cpu", weights_only=False)
        self.hidden = int(hybrid_ckpt["hidden"])
        self.dropout = float(hybrid_ckpt["dropout"])
        self.in_dim = int(hybrid_ckpt["in_dim"])
        self.scaler_mean = np.asarray(hybrid_ckpt["scaler_mean"], dtype=np.float64)
        self.scaler_scale = np.asarray(hybrid_ckpt["scaler_scale"], dtype=np.float64)
        self.head = MLPHead(self.in_dim, self.hidden, dropout=self.dropout)
        self.head.load_state_dict(hybrid_ckpt["head_state_dict"])
        self.head.to(self.device).eval()

        self.transform = build_eval_transform(INPUT_SIZE)

    @torch.inference_mode()
    def predict(self, image_bytes: bytes) -> dict:
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        arr = np.asarray(image)  # HWC uint8 RGB

        captured: dict[str, torch.Tensor] = {}
        handle = self.backbone.avgpool.register_forward_hook(
            lambda _m, _i, out: captured.__setitem__("feature", out)
        )
        try:
            tensor = self.transform(image).unsqueeze(0).to(self.device)
            _ = self.backbone(tensor)
        finally:
            handle.remove()
        if "feature" not in captured:
            raise RuntimeError("Gagal mengekstrak embedding (hook avgpool).")
        embedding = captured["feature"].float().flatten(1).cpu().numpy().astype(np.float64)

        color = np.asarray(list(extract_color_features(arr).values()), dtype=np.float64).reshape(1, -1)
        texture = np.asarray(list(extract_texture_features(arr).values()), dtype=np.float64).reshape(1, -1)
        features = np.hstack([embedding, color, texture]).astype(np.float64)
        if features.shape[1] != self.in_dim:
            raise RuntimeError(
                f"Dimensi fitur tidak sesuai: {features.shape[1]} != {self.in_dim}"
            )

        scaled = (features - self.scaler_mean) / self.scaler_scale
        logits = self.head(torch.from_numpy(scaled.astype(np.float32)).to(self.device))
        probs = torch.softmax(logits, dim=1).cpu().numpy()[0]
        idx = int(np.argmax(probs))
        return {
            "index": idx,
            "code": CLASS_CODES[idx],
            "score": float(probs[idx] * 100.0),
            "probabilities": [float(p) for p in probs],
        }
