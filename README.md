> **Public Showcase Notice**
>
> This repository is a portfolio/showcase version of PlantDiseaseAI.
> Core inference, training, model artifacts, datasets, similarity/retrieval logic,
> production configuration, databases, and private implementation details are intentionally
> not included. The full implementation is maintained privately.
>
> **Copyright:** © 2026 Khaled Alabaiwi. No license is granted for reuse, redistribution,
> or derivative works unless explicit written permission is provided.
>
\n# PlantDiseaseAI 🌿

<p align="center">
  <strong>AI-powered plant disease diagnosis, explainability, plant tracking, and model-quality analysis.</strong>
</p>

<p align="center">
  <img src="docs/screenshots/dashboard.png" alt="PlantDiseaseAI Dashboard" width="1000">
</p>

PlantDiseaseAI is a full-stack AI platform for analyzing plant leaf images using deep learning.  
It combines a primary disease classifier with an independent Leaf Guard, rejection logic, Grad-CAM explainability, plant profiles, follow-up comparisons, feedback collection, and advanced AI/model-analysis tools.

> **Project status:** Active portfolio / research project  
> **Core stack:** Python · Flask · TensorFlow/Keras · MobileNetV2 · SQLite · JavaScript

---

## ✨ Highlights

- **54 supported plant / disease / condition classes**
- **107,313 cleaned images**
- **95.71% validation accuracy**
- **99.53% Top-3 validation accuracy**
- **89.25% Macro F1**
- Independent **Leaf Guard**
- Out-of-distribution / weak-input rejection logic
- **Grad-CAM** explainability
- **Top-3** model candidates
- Smart Camera workflow
- My Plants + Care Journal
- Follow-up scan comparison
- Feedback Loop
- Dataset Intelligence
- Calibration / OOD / Failure Lab
- Simple and Professional user modes
- Arabic and English interface

---

## 🧠 AI Pipeline

```mermaid
flowchart LR
    A[Leaf Image] --> B[Image Quality Check]
    B --> C[Leaf Guard]
    C -->|Rejected| R[Retake / Unsupported Input]
    C -->|Accepted| D[Disease Classifier]
    D --> E[TTA / Confidence Checks]
    E --> F[OOD / Rejection Profile]
    F -->|Rejected| R
    F -->|Accepted| G[Diagnosis]
    G --> H[Grad-CAM]
    G --> I[Top-3 Candidates]
    G --> J[My Plants / Follow-up]
    G --> K[Feedback Loop]
    G --> L[Similarity / Evidence Tools]
```

The platform is designed to **reject weak evidence instead of forcing a diagnosis**.

---

# 📸 Platform Showcase

## Dashboard

A central analytics view for diagnoses, healthy/possible-condition distribution, recent result quality, and scan history.

<p align="center">
  <img src="docs/screenshots/dashboard.png" alt="PlantDiseaseAI Dashboard" width="1000">
</p>

---

## Diagnosis Intelligence Center

The diagnosis workspace combines the analyzed image, primary model result, reliability context, supported-class information, action guidance, follow-up tools, and plant linking.

<p align="center">
  <img src="docs/screenshots/diagnosis.png" alt="Diagnosis Intelligence Center" width="1000">
</p>

**Key signals presented without misleading interpretation:**

- primary classification
- reliability / review state
- Top-3 candidates when available
- Leaf Guard context
- TTA and model-stability information
- supported-class metrics
- reference evidence
- Grad-CAM availability
- follow-up context
- feedback

---

## Smart Leaf Camera

The Smart Camera provides a guided capture workflow for obtaining a close, usable image of a single leaf.

<p align="center">
  <img src="docs/screenshots/smart-camera.png" alt="Smart Leaf Camera" width="1000">
</p>

The diagnosis flow preserves the Leaf Guard threshold while checking the visible frame and centered crops before deciding whether the image is suitable for diagnosis.

---

## My Plants & Follow-up

PlantDiseaseAI supports longitudinal plant tracking instead of treating every scan as an isolated prediction.

<p align="center">
  <img src="docs/screenshots/my-plants.png" alt="My Plants" width="1000">
</p>

Saved plants can include:

- plant profile
- diagnosis history
- care journal
- environment
- follow-up reminders
- scan-to-scan comparison
- combined care + diagnosis timeline

---

## Grad-CAM Explainability

Grad-CAM provides an approximate visualization of image regions that contributed to the model output.

<p align="center">
  <img src="docs/screenshots/gradcam.png" alt="Grad-CAM Lab" width="1000">
</p>

> **Important:** Grad-CAM is not a lesion-area measurement, disease-severity score, or causal proof.

---

## AI Model Center

Professional mode exposes deeper information about the active AI components and model-analysis tools.

<p align="center">
  <img src="docs/screenshots/pro-mode.png" alt="AI Model Center" width="1000">
</p>

Available/visible tooling includes:

- Disease Classifier status
- Leaf Guard status
- Grad-CAM
- Similarity Search
- Model Playground
- AI Consensus experiments
- Performance Benchmark
- segmentation / leaf-isolation experiments

---

## Dataset Intelligence

Dataset Intelligence surfaces class balance, validation support, per-class performance, and weak/limited-support classes without exposing raw internal objects.

<p align="center">
  <img src="docs/screenshots/dataset-intelligence.png" alt="Dataset Intelligence" width="1000">
</p>

---

# 📊 Model Performance

## Main Disease Classifier

| Metric | Result |
|---|---:|
| Validation Accuracy | **95.71%** |
| Top-3 Accuracy | **99.53%** |
| Macro Precision | **90.23%** |
| Macro Recall | **89.11%** |
| Macro F1 | **89.25%** |
| Weighted F1 | **95.71%** |

### Model

- Architecture: **MobileNetV2-based classifier**
- Input size: **224 × 224**
- Supported classes: **54**
- Framework: **TensorFlow / Keras**

---

## Leaf Guard

An independent leaf/non-leaf guard runs before disease classification.

| Metric | Result |
|---|---:|
| Leaf Recall | **99.61%** |
| Non-leaf Reject Rate | **99.80%** |
| False Accept Rate | **0.20%** |
| Current Threshold | **0.990** |

Its purpose is to reduce forced classification on clearly unsuitable inputs.

---

# 🧩 Core Features

## Diagnosis Intelligence

- main diagnosis result
- Top-3 candidates
- model reliability context
- Leaf Guard information
- TTA stability
- prediction margin
- class Precision / Recall / F1
- Grad-CAM
- reference dataset images
- feedback controls
- plant linking
- printable diagnosis report

## My Plants

- saved plant profiles
- nickname / species
- environment information
- diagnosis history
- care journal
- follow-up reminders
- scan comparison
- longitudinal timeline

## Smart Camera

- camera capture workflow
- crop-aware Leaf Guard evaluation
- retake guidance
- direct diagnosis flow

## Advanced AI / Data Tools

- AI Model Center
- Dataset Intelligence
- Dataset Explorer
- Calibration Lab
- OOD Playground
- Failure Lab
- Similarity Search
- AI Consensus experiments
- Benchmark Lab
- Batch Analyzer
- Grad-CAM Lab

## Feedback Loop

Users can mark predictions as:

- correct
- wrong plant
- wrong disease
- should have been rejected
- other

Reviewed feedback can later support retraining candidates.

---

# 🏗️ Technology Stack

## AI / Machine Learning

- Python
- TensorFlow / Keras
- MobileNetV2
- NumPy
- Grad-CAM

## Backend

- Flask
- SQLite

## Frontend

- HTML
- CSS
- JavaScript
- Jinja templates

## Development / Quality

- Git / GitHub
- pytest
- Ruff
- Bandit
- pip-audit
- GitHub Actions
- Waitress

---

# 📁 Project Structure

```text
PlantDiseaseAI/
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   └── services/
│   ├── models/
│   ├── app.py
│   ├── predict.py
│   ├── leaf_guard.py
│   └── gradcam_service.py
├── frontend/
│   ├── templates/
│   └── static/
├── ml/
├── docs/
│   ├── evaluation/
│   └── screenshots/
├── requirements/
├── scripts/
│   ├── verify/
│   ├── maintenance/
│   ├── install/
│   └── github/
├── .env.example
├── .gitignore
└── README.md
```

---

# 🗃️ Dataset

The complete training dataset is intentionally excluded from this repository because of its size.

Current cleaned dataset:

- **107,313 clean images**
- **54 classes**
- approximately **86,181 training images**
- **21,132 validation images**

Dataset preparation included:

- corrupted-image removal
- duplicate cleanup
- train/validation leakage cleanup
- class-coverage verification
- quarantine of problematic samples

More details are available in [`docs/DATASET.md`](docs/DATASET.md).

---

# 🚀 Local Setup

# ⚠️ Interpretation & Limitations

PlantDiseaseAI intentionally avoids several misleading interpretations:

- **Model confidence is not disease severity.**
- **Grad-CAM is not diseased-area percentage.**
- Similarity results are supporting visual evidence, not an independent diagnosis.
- Evidence agreement / consensus is not a calibrated disease probability.
- Weather information is contextual only.
- Changes in classifier confidence between two scans do not prove biological improvement or deterioration.
- Visually similar nutrient deficiencies can require soil or tissue analysis for confirmation.
- The classifier can only reason within its supported label set.
- A single image should not be treated as a complete agronomic assessment.

This project is best understood as an **AI decision-support and research platform**.

---

# 🗺️ Roadmap

Planned development includes:

- Similarity Search V2
- Evidence / AI Consensus Engine
- Calibration V2
- OOD and Failure Lab V2
- Dataset Intelligence V2
- advanced Smart Camera quality checks
- Batch Analyzer V2
- Insights and Plant Health Map
- Reports V2
- My Plants / Follow-up V3
- PWA and notifications
- automated regression tests
- production security hardening
- deployment packaging

Optional research models such as DINOv3, SAM2, and vision-language models will be evaluated in isolated environments before production integration.

---

# 🇸🇦 العربية

**PlantDiseaseAI** منصة ذكاء اصطناعي لتحليل صور أوراق النباتات ودعم تشخيص الحالات التي يغطيها النموذج.

تشمل المنصة:

- التحقق من ملاءمة صورة الورقة قبل التشخيص
- تصنيف الحالات المدعومة
- Grad-CAM لتفسير تركيز النموذج بصورة تقريبية
- حفظ النباتات ومتابعتها عبر الزمن
- سجل العناية والمتابعة
- مقارنة الفحوصات
- Smart Camera
- أدوات احترافية لتحليل النموذج والبيانات
- Feedback Loop لتحليل الأخطاء والتحسين المستقبلي

> **درجة ثقة النموذج لا تعني شدة المرض، وGrad-CAM لا يمثل نسبة مساحة الإصابة.**

---

# 📚 Documentation

- [Architecture](docs/architecture.md)
- [Model Card](docs/MODEL_CARD.md)
- [Dataset Notes](docs/DATASET.md)
- [Project Structure](docs/PROJECT_STRUCTURE.md)
- [GitHub Release Checklist](docs/GITHUB_RELEASE_CHECKLIST.md)

---

# 👨‍💻 Author

**Khaled Alabaiwi**

Computer Science graduate interested in Artificial Intelligence, Machine Learning, Computer Vision, and software development.

---

# 📄 License

No open-source license has been selected yet.

Until a license is explicitly added, normal copyright rules apply.


# ðŸ”’ Public Showcase

This repository is intended for **portfolio and technical-review purposes**.

The complete runnable implementation is maintained privately and intentionally excludes:

- core AI inference and training implementation
- trained model artifacts
- private backend service logic
- datasets and runtime databases
- production configuration and secrets

The screenshots, documented architecture, model metrics, supported capabilities, and public interface code are provided to demonstrate the scope and engineering work of the project.

Additional implementation details can be shared privately for recruitment or technical review.

---

---

# ðŸ“š Documentation

- [Source Availability](docs/SOURCE_AVAILABILITY.md)
- [Security Policy](SECURITY.md)
- [Copyright & Source Availability](COPYRIGHT.md)

> Detailed private implementation documentation is maintained with the full project repository.
