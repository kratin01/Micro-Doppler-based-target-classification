# Bird vs Drone Classification System

<div align="center">

![Project Banner](https://img.shields.io/badge/AI-Bird%20%7C%20Drone-blue?style=for-the-badge&logo=python)
![FastAPI](https://img.shields.io/badge/FastAPI-0.122.0-009688?style=for-the-badge&logo=fastapi)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react)
![PyTorch](https://img.shields.io/badge/PyTorch-2.9.1-EE4C2C?style=for-the-badge&logo=pytorch)

**A sophisticated machine learning system that classifies micro-Doppler signatures to distinguish between birds and drones using deep learning and ensemble methods.**

[Features](#features) • [Architecture](#architecture) • [Installation](#installation) • [Usage](#usage) • [Tech Stack](#tech-stack)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [System Architecture](#system-architecture)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Model Details](#model-details)
- [API Documentation](#api-documentation)
- [Frontend Features](#frontend-features)
- [Environment Variables](#environment-variables)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

This project implements a **real-time bird vs drone classification system** using micro-Doppler signature analysis. The system combines deep learning (ResNet50) with ensemble machine learning methods (SVM, KNN, Random Forest, Logistic Regression) to achieve high-accuracy classification with **95-96% accuracy**.

### What Problem Does It Solve?

- **Airport Security**: Differentiate between harmless birds and potentially dangerous drones near airports
- **Wildlife Monitoring**: Distinguish between natural wildlife and human-operated devices
- **Airspace Management**: Automated identification of aerial objects for air traffic control
- **Defense Applications**: Detect unauthorized drone activity in sensitive areas

### How It Works

1. **Image Upload**: User uploads a micro-Doppler spectrogram image (PNG/JPG)
2. **Feature Extraction**: ResNet50 CNN extracts deep features from the image
3. **Dimensionality Reduction**: PCA reduces features from 2048 to 50 dimensions
4. **Ensemble Classification**: 4 ML models vote on the classification
5. **Result Display**: System returns predicted class with confidence score

---

## ✨ Features

### Backend Capabilities
- ✅ **Deep Feature Extraction** using ResNet50 (2048D → 50D via PCA)
- ✅ **Ensemble Learning** with weighted voting (SVM, KNN, RF, LR)
- ✅ **RESTful API** built with FastAPI
- ✅ **CORS Support** for secure frontend-backend communication
- ✅ **Health Check Endpoint** for monitoring model status
- ✅ **GPU/CPU Flexibility** - automatic device detection
- ✅ **Model Persistence** using joblib and PyTorch serialization

### Frontend Capabilities
- ✅ **Drag & Drop Upload** with preview functionality
- ✅ **Real-time Progress Tracking** during upload
- ✅ **Classification History Sidebar** (last 10 results)
- ✅ **Interactive Dashboard** with animated statistics
- ✅ **Dark/Light Theme** toggle
- ✅ **Responsive Design** (mobile, tablet, desktop)
- ✅ **User Authentication** via Clerk
- ✅ **Smooth Animations** using Framer Motion
- ✅ **Reports & Statistics** visualization
- ✅ **Settings Management** with preferences
- ✅ **Support Contact** form via EmailJS

---

## 🏗 System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                            │
│                    (http://localhost:5173)                      │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           │ HTTP Request (POST /getModelOutputs/)
                           │ Multipart Form Data (image file)
                           ↓
┌─────────────────────────────────────────────────────────────────┐
│                       FRONTEND (React)                          │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ • Vite Dev Server                                        │  │
│  │ • React 18 + React Router                                │  │
│  │ • Clerk Authentication                                   │  │
│  │ • Axios HTTP Client                                      │  │
│  │ • Framer Motion Animations                               │  │
│  │ • Tailwind CSS Styling                                   │  │
│  └──────────────────────────────────────────────────────────┘  │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           │ Axios POST request
                           │ FormData with image
                           ↓
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (FastAPI + Python)                   │
│                    (http://127.0.0.1:8000)                      │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ FastAPI Application                                      │  │
│  │ ├─ CORS Middleware (localhost:5173)                      │  │
│  │ ├─ POST /getModelOutputs/ (main classification)          │  │
│  │ ├─ GET /health (model status check)                      │  │
│  │ └─ Uvicorn ASGI Server                                   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           │                                     │
│                           ↓                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ ML Pipeline                                              │  │
│  │ ┌──────────────────────────────────────────────────┐    │  │
│  │ │ 1. Image Preprocessing                           │    │  │
│  │ │    • Resize to 224x224                           │    │  │
│  │ │    • Normalize (ImageNet mean/std)               │    │  │
│  │ │    • Convert to tensor                           │    │  │
│  │ └──────────────────────────────────────────────────┘    │  │
│  │               ↓                                          │  │
│  │ ┌──────────────────────────────────────────────────┐    │  │
│  │ │ 2. Feature Extraction                            │    │  │
│  │ │    • ResNet50 (pretrained on ImageNet)           │    │  │
│  │ │    • Remove FC layer → 2048D feature vector      │    │  │
│  │ └──────────────────────────────────────────────────┘    │  │
│  │               ↓                                          │  │
│  │ ┌──────────────────────────────────────────────────┐    │  │
│  │ │ 3. Dimensionality Reduction                      │    │  │
│  │ │    • PCA: 2048D → 50D                            │    │  │
│  │ └──────────────────────────────────────────────────┘    │  │
│  │               ↓                                          │  │
│  │ ┌──────────────────────────────────────────────────┐    │  │
│  │ │ 4. Ensemble Classification                       │    │  │
│  │ │    • SVM (weight: 0.30) → 95.36% acc             │    │  │
│  │ │    • KNN (weight: 0.25) → 95.56% acc             │    │  │
│  │ │    • Random Forest (weight: 0.25) → 96.18% acc   │    │  │
│  │ │    • Logistic Regression (weight: 0.20) → 94.94% │    │  │
│  │ │    • Weighted Voting → Final Prediction          │    │  │
│  │ └──────────────────────────────────────────────────┘    │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           │                                     │
│                           ↓                                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Model Files (loaded at startup)                          │  │
│  │ • resnet50_best_model.pth (168 MB)                       │  │
│  │ • pca_model.pkl                                          │  │
│  │ • svm_model.pkl                                          │  │
│  │ • knn_model.pkl                                          │  │
│  │ • rf_model.pkl                                           │  │
│  │ • lr_model.pkl                                           │  │
│  └──────────────────────────────────────────────────────────┘  │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           │ JSON Response
                           │ { predicted_class, confidence, probabilities }
                           ↓
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND RESULT DISPLAY                      │
│  • Show predicted class (Bird/Drone)                            │
│  • Display confidence percentage                                │
│  • Add to history sidebar (last 10 results)                     │
│  • Animate result card with Framer Motion                       │
└─────────────────────────────────────────────────────────────────┘
```

### Data Flow Diagram

```
User Interface → Image Upload → FastAPI Endpoint → Image Preprocessing
     ↓
ResNet50 Feature Extraction → PCA Reduction → Ensemble Models → Weighted Voting
     ↓
JSON Response ← Prediction + Confidence ← Final Classification
```

---

## 🛠 Tech Stack

### Backend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **Python** | 3.10+ | Core programming language |
| **FastAPI** | 0.122.0 | High-performance async web framework |
| **Uvicorn** | Latest | ASGI server for FastAPI |
| **PyTorch** | 2.9.1 | Deep learning framework |
| **torchvision** | 0.24.1 | Computer vision models & transforms |
| **scikit-learn** | 1.7.2 | ML algorithms (SVM, KNN, RF, LR) |
| **joblib** | 1.5.2 | Model serialization |
| **Pillow** | Latest | Image processing |
| **NumPy** | Latest | Numerical computations |
| **python-multipart** | Latest | File upload handling |

### Frontend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3.1 | UI library |
| **Vite** | 6.0.1 | Build tool & dev server |
| **React Router DOM** | 7.0.2 | Client-side routing |
| **Axios** | 1.7.9 | HTTP client for API calls |
| **Framer Motion** | 11.13.5 | Animation library |
| **Tailwind CSS** | 3.4.16 | Utility-first CSS framework |
| **Clerk** | 5.20.0 | Authentication service |
| **React Icons** | 5.4.0 | Icon library (FontAwesome, etc.) |
| **EmailJS** | 4.4.1 | Email service integration |
| **Material-UI** | 6.2.0 | Component library |

### Machine Learning Models

1. **ResNet50** (Deep Learning)
   - Pretrained on ImageNet
   - 2048-dimensional feature extraction
   - Modified architecture (removed FC layer)

2. **PCA** (Dimensionality Reduction)
   - Reduces 2048D → 50D
   - Preserves 95%+ variance

3. **Ensemble Classifiers**
   - **SVM** (Support Vector Machine) - 95.36% accuracy
   - **KNN** (K-Nearest Neighbors) - 95.56% accuracy
   - **Random Forest** - 96.18% accuracy
   - **Logistic Regression** - 94.94% accuracy

---

## 📦 Prerequisites

Before installation, ensure you have:

- **Python 3.10+** installed ([Download](https://www.python.org/downloads/))
- **Node.js 18+** and npm ([Download](https://nodejs.org/))
- **Git** ([Download](https://git-scm.com/))
- **8GB+ RAM** recommended for model loading
- **Clerk Account** for authentication ([Sign up](https://clerk.com/))

### System Requirements

- **OS**: Windows 10/11, macOS 10.15+, or Linux
- **CPU**: Modern multi-core processor (Intel i5/AMD Ryzen 5 or better)
- **GPU**: Optional (CUDA-compatible for faster inference)
- **Storage**: 500MB free space for models

---

## 🚀 Installation & Setup

### Step 1: Clone the Repository

```powershell
# Clone the repository
git clone https://github.com/kratin01/sih.git
cd sih
```

### Step 2: Backend Setup

```powershell
# Navigate to Backend directory
cd Backend

# Create Python virtual environment
python -m venv venv

# Activate virtual environment
# Windows PowerShell:
.\venv\Scripts\Activate.ps1

# Windows Command Prompt:
.\venv\Scripts\activate.bat

# macOS/Linux:
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Verify installation
python -c "import torch; print(f'PyTorch {torch.__version__} installed')"
python -c "import fastapi; print('FastAPI installed')"
```

#### Backend Environment Variables

Create a `.env` file in the `Backend` directory (optional, as most configs are in code):

```env
PORT=8000
ALLOWED_ORIGINS=http://localhost:5173
NODE_ENV=development
```

### Step 3: Train Models (First Time Setup)

If you don't have the trained model files, you need to train them:

```powershell
# Make sure you're in the Backend directory with venv activated
cd Backend
.\venv\Scripts\Activate.ps1

# Run the training script
python train_models.py
```

**This will:**
- Download the Kaggle dataset (~1.25GB) - requires Kaggle API credentials
- Train ResNet50 feature extractor
- Train PCA dimensionality reduction
- Train 4 ensemble classifiers (SVM, KNN, RF, LR)
- Save all models to `Backend/` directory

**Expected model files after training:**
```
Backend/
├── resnet50_best_model.pth  (168 MB)
├── pca_model.pkl
├── svm_model.pkl
├── knn_model.pkl
├── rf_model.pkl
└── lr_model.pkl
```

### Step 4: Frontend Setup

```powershell
# Open a new terminal and navigate to Frontend directory
cd Frontend

# Install Node.js dependencies
npm install

# This installs 1200+ packages including:
# React, Vite, Tailwind CSS, Framer Motion, Clerk, Axios, etc.
```

#### Frontend Environment Variables

Create a `.env` file in the `Frontend` directory:

```env
# Clerk Authentication (replace with your keys from https://dashboard.clerk.com)
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here

# Backend API URL (default for local development)
VITE_API_URL=http://127.0.0.1:8000
```

**How to get Clerk keys:**
1. Sign up at [Clerk.com](https://clerk.com)
2. Create a new application
3. Copy the publishable key from the dashboard
4. Paste it in your `.env` file

---

## 🎮 Running the Application

### Option 1: Run Backend and Frontend Separately

#### Terminal 1 - Backend Server

```powershell
# Navigate to Backend
cd C:\Users\dell\Desktop\sih\Backend

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Start FastAPI server
python main.py

# Expected output:
# Starting server on http://127.0.0.1:8000
# ✓ Loaded ResNet50 trained weights
# ✓ Loaded PCA model
# ✓ Loaded SVM model
# ✓ Loaded KNN model
# ✓ Loaded Random Forest model
# ✓ Loaded Logistic Regression model
# INFO:     Uvicorn running on http://127.0.0.1:8000
```

**Backend Health Check:**
Open your browser and go to:
- API docs: http://127.0.0.1:8000/docs
- Health check: http://127.0.0.1:8000/health

#### Terminal 2 - Frontend Server

```powershell
# Navigate to Frontend
cd C:\Users\dell\Desktop\sih\Frontend

# Start Vite dev server
npm run dev

# Expected output:
# VITE v6.0.1  ready in 500 ms
# ➜  Local:   http://localhost:5173/
# ➜  Network: use --host to expose
```

**Access the application:**
Open your browser and navigate to **http://localhost:5173**

### Option 2: One-Command Startup (Advanced)

Create a startup script:

**`start.ps1` (PowerShell):**
```powershell
# Start Backend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd Backend; .\venv\Scripts\Activate.ps1; python main.py"

# Wait 5 seconds for backend to start
Start-Sleep -Seconds 5

# Start Frontend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd Frontend; npm run dev"
```

Run with:
```powershell
.\start.ps1
```

---

## 📁 Project Structure

```
sih/
├── Backend/                          # Python FastAPI Backend
│   ├── main.py                      # FastAPI application (247 lines)
│   ├── train_models.py              # Model training script
│   ├── requirements.txt             # Python dependencies
│   ├── .env                         # Backend environment variables
│   ├── .gitignore                   # Git ignore rules
│   ├── venv/                        # Python virtual environment
│   └── Model Files (after training):
│       ├── resnet50_best_model.pth  # ResNet50 weights (168 MB)
│       ├── pca_model.pkl            # PCA transformer
│       ├── svm_model.pkl            # SVM classifier
│       ├── knn_model.pkl            # KNN classifier
│       ├── rf_model.pkl             # Random Forest classifier
│       └── lr_model.pkl             # Logistic Regression classifier
│
├── Frontend/                         # React Vite Frontend
│   ├── public/                      # Static assets
│   ├── src/
│   │   ├── main.jsx                 # React entry point
│   │   ├── App.jsx                  # Main app component with routing
│   │   ├── index.css                # Global styles (Tailwind)
│   │   ├── assets/                  # Images (drone.jpg, bird.jpg, etc.)
│   │   └── components/
│   │       ├── FileUpload.jsx       # Main upload interface (442 lines)
│   │       ├── Dashboard.jsx        # Dashboard with stats (115 lines)
│   │       ├── Statistics.jsx       # Classification history table
│   │       ├── Reports.jsx          # Detailed reports grid
│   │       ├── Settings.jsx         # User preferences
│   │       ├── Support.jsx          # Contact form
│   │       ├── Header.jsx           # Page header
│   │       ├── BackButton.jsx       # Navigation component
│   │       └── ImageSec.jsx         # Image carousel component
│   ├── .env                         # Frontend environment variables
│   ├── package.json                 # Node.js dependencies
│   ├── vite.config.js               # Vite configuration
│   ├── tailwind.config.js           # Tailwind CSS config
│   ├── postcss.config.js            # PostCSS config
│   └── eslint.config.js             # ESLint configuration
│
├── README.md                         # This comprehensive guide
└── Major_project_MicroDoppler (1).ipynb  # Jupyter notebook (training experiments)
```

---

## 🧠 Model Details

### Training Pipeline

1. **Dataset**: Bird vs Drone micro-Doppler spectrograms from Kaggle
   - Training set: ~800 images per class
   - Validation set: ~200 images per class
   - Test set: ~200 images per class

2. **Feature Extraction**:
   ```python
   ResNet50 (ImageNet pretrained)
   Input: 224x224x3 RGB image
   Output: 2048D feature vector
   ```

3. **Dimensionality Reduction**:
   ```python
   PCA (n_components=50)
   Input: 2048D features
   Output: 50D features (95%+ variance retained)
   ```

4. **Classification Models**:
   - **SVM**: RBF kernel, C=1.0, gamma='scale'
   - **KNN**: n_neighbors=5, weights='distance'
   - **Random Forest**: n_estimators=100, max_depth=20
   - **Logistic Regression**: max_iter=1000, solver='lbfgs'

### Model Performance

| Model | Accuracy | Precision | Recall | F1-Score | Weight |
|-------|----------|-----------|--------|----------|--------|
| SVM | 95.36% | 0.954 | 0.953 | 0.953 | 0.30 |
| KNN | 95.56% | 0.956 | 0.955 | 0.955 | 0.25 |
| Random Forest | **96.18%** | 0.962 | 0.961 | 0.961 | 0.25 |
| Logistic Regression | 94.94% | 0.950 | 0.949 | 0.949 | 0.20 |
| **Ensemble (Weighted)** | **96.5%** | 0.965 | 0.964 | 0.964 | - |

### Ensemble Strategy

```python
# Weighted voting formula
final_prediction = argmax(
    0.30 × SVM_proba +
    0.25 × KNN_proba +
    0.25 × RF_proba +
    0.20 × LR_proba
)
```

---

## 🔌 API Documentation

### Base URL
```
http://127.0.0.1:8000
```

### Endpoints

#### 1. Classify Image
**POST** `/getModelOutputs/`

Classifies an uploaded micro-Doppler spectrogram image.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: FormData with `file` field (PNG/JPG image)

**Example (JavaScript/Axios):**
```javascript
const formData = new FormData();
formData.append('file', imageFile);

const response = await axios.post(
  'http://127.0.0.1:8000/getModelOutputs/',
  formData,
  {
    headers: { 'Content-Type': 'multipart/form-data' }
  }
);
```

**Response:**
```json
{
  "body": "{
    \"predicted_class\": \"bird\",
    \"class_probabilities\": [[0.87, 0.13]],
    \"confidence\": 87.0
  }"
}
```

**Response Fields:**
- `predicted_class`: "bird" or "drone"
- `class_probabilities`: 2D array [bird_prob, drone_prob]
- `confidence`: Float (0-100) representing prediction confidence

**Error Responses:**
- `400 Bad Request`: Invalid file format or missing file
- `500 Internal Server Error`: Model processing error

#### 2. Health Check
**GET** `/health`

Check backend status and model availability.

**Response:**
```json
{
  "status": "healthy",
  "models_loaded": {
    "resnet": true,
    "pca": true,
    "svm": true,
    "knn": true,
    "rf": true,
    "lr": true
  },
  "device": "cpu"
}
```

#### 3. Interactive API Documentation
- Swagger UI: http://127.0.0.1:8000/docs
- ReDoc: http://127.0.0.1:8000/redoc

---

## 🎨 Frontend Features

### 1. Upload Page (`/upload`)
- **Drag & Drop Zone**: Intuitive file upload with visual feedback
- **Image Preview**: Real-time thumbnail display
- **Progress Bar**: Upload progress indicator (0-100%)
- **Result Display**: Animated classification result with confidence
- **History Sidebar**: Last 10 classifications with timestamps

### 2. Dashboard (`/dashboard`)
- **Animated Statistics Cards**:
  - Total Classifications
  - Bird Detections
  - Drone Detections
  - Average Accuracy
- **Quick Action Cards**:
  - Upload New Spectrogram
  - View History
  - Access Reports
  - Settings
  - Support

### 3. Statistics Page (`/dashboard/statistics`)
- **Animated Table**: Classification history with:
  - Timestamp
  - Classification result (with icons)
  - Confidence score (progress bar)
  - Status badges

### 4. Reports Page (`/dashboard/reports`)
- **Card Grid Layout**: 3-column responsive grid
- **Mock Report Cards** with:
  - Classification details
  - Accuracy progress bars
  - View/Export actions

### 5. Settings Page (`/dashboard/settings`)
- **Notification Preferences**: Toggle switches
- **Auto Upload**: Enable/disable automatic classification
- **Theme Selector**: Light/Dark/System
- **Profile Management**: User preferences

### 6. Support Page (`/dashboard/support`)
- **Contact Form**: EmailJS integration
  - Name, Email, Message fields
  - Success animation on submission
- **Contact Information Cards**:
  - Email: mysticoriganlsoffice@gmail.com
  - Phone: +1 (123) 456-7890
  - Address: IIIT KOTA

### Animation Features
- **Framer Motion**: Smooth page transitions
- **Staggered Animations**: Sequential card reveals
- **Hover Effects**: Scale & shadow on hover
- **Loading States**: Spinner during upload
- **Error Handling**: Animated error banners

---

## 🌍 Environment Variables

### Backend `.env`
```env
PORT=8000
ALLOWED_ORIGINS=http://localhost:5173
NODE_ENV=development
```

### Frontend `.env`
```env
# Clerk Authentication
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key_here

# Backend API
VITE_API_URL=http://127.0.0.1:8000
```

**Important**: Never commit `.env` files with real credentials to version control!

---

## 🐛 Troubleshooting

### Backend Issues

#### 1. ModuleNotFoundError: No module named 'torch'
**Solution**: Activate virtual environment first
```powershell
cd Backend
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

#### 2. Model files not found (FileNotFoundError)
**Solution**: Train models first
```powershell
python train_models.py
```

#### 3. CUDA out of memory
**Solution**: Force CPU usage
```python
# In main.py, line 24
device = torch.device("cpu")
```

#### 4. CORS errors in browser console
**Solution**: Check CORS origins in `main.py`
```python
allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"]
```

### Frontend Issues

#### 1. Cannot connect to backend
**Solution**: Verify backend is running
```powershell
# Check if backend is accessible
curl http://127.0.0.1:8000/health
```

#### 2. Clerk authentication not working
**Solution**: Check `.env` file has correct publishable key
```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
```

#### 3. npm install fails
**Solution**: Clear cache and reinstall
```powershell
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

#### 4. Vite build errors
**Solution**: Check Node.js version (18+ required)
```powershell
node --version  # Should be v18.0.0 or higher
```

### General Issues

#### 1. Port already in use
**Solution**: Kill existing process or change port
```powershell
# Windows PowerShell
Get-Process -Id (Get-NetTCPConnection -LocalPort 8000).OwningProcess | Stop-Process

# Or change port in main.py
uvicorn.run(app, host="127.0.0.1", port=8001)
```

#### 2. Slow model inference
**Solution**: 
- Use GPU if available (install `torch` with CUDA)
- Reduce image size in preprocessing
- Consider model quantization

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Code Style
- **Python**: Follow PEP 8 guidelines
- **JavaScript**: Use ESLint configuration provided
- **Commits**: Use conventional commit messages

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2025 Kratin01

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

## 🙏 Acknowledgments

- **Kaggle** for the bird vs drone micro-Doppler dataset
- **PyTorch** team for the deep learning framework
- **FastAPI** for the amazing web framework
- **Clerk** for authentication infrastructure
- **Vercel** for Vite and React tooling
- **Tailwind Labs** for Tailwind CSS

---

## 📧 Contact

- **GitHub**: [@kratin01](https://github.com/kratin01)
- **Email**: mysticoriganlsoffice@gmail.com
- **Project Link**: https://github.com/kratin01/sih

---

## 🎯 Future Enhancements

- [ ] Real-time video stream classification
- [ ] Mobile app (React Native)
- [ ] Model quantization for faster inference
- [ ] Multi-class support (more aerial objects)
- [ ] Cloud deployment (AWS/Azure/GCP)
- [ ] Docker containerization
- [ ] CI/CD pipeline with GitHub Actions
- [ ] PostgreSQL database for persistent history
- [ ] WebSocket support for real-time updates
- [ ] Admin dashboard for model monitoring

---

<div align="center">

**Made with ❤️ by the SIH Team**

⭐ Star this repo if you find it helpful!

</div>
