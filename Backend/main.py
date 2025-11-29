from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import torch
import torch.nn as nn
from torchvision import transforms, models
from PIL import Image
import io
import numpy as np
import joblib
import json
import os

app = FastAPI()

# Configure CORS to allow frontend requests from all origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Device configuration
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# Image transformations (same as training)
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])

# Global variables for models
resnet_model = None
pca_model = None
svm_model = None
knn_model = None
rf_model = None
lr_model = None
class_names = ['bird', 'drone']
model_weights = None

# Get the directory where main.py is located
BACKEND_DIR = os.path.dirname(os.path.abspath(__file__))

def load_models():
    """Load all trained models"""
    global resnet_model, pca_model, svm_model, knn_model, rf_model, lr_model, model_weights
    
    try:
        # Load ResNet50 for feature extraction
        resnet_model = models.resnet50(pretrained=False)
        resnet_model.fc = nn.Identity()  # Remove classification head
        
        # Try to load trained weights if available
        resnet_path = os.path.join(BACKEND_DIR, "resnet50_best_model.pth")
        if os.path.exists(resnet_path):
            resnet_model.load_state_dict(torch.load(resnet_path, map_location=device))
            print("✓ Loaded ResNet50 trained weights")
        else:
            print("⚠ ResNet50 weights not found, using pretrained features")
            resnet_model = models.resnet50(pretrained=True)
            resnet_model.fc = nn.Identity()
        
        resnet_model = resnet_model.to(device)
        resnet_model.eval()
        
        # Load PCA model
        pca_path = os.path.join(BACKEND_DIR, "pca_model.pkl")
        if os.path.exists(pca_path):
            pca_model = joblib.load(pca_path)
            print("✓ Loaded PCA model")
        else:
            raise FileNotFoundError(f"pca_model.pkl not found at {pca_path}")
        
        # Load ensemble models
        svm_path = os.path.join(BACKEND_DIR, "svm_model.pkl")
        if os.path.exists(svm_path):
            svm_model = joblib.load(svm_path)
            print("✓ Loaded SVM model")
        else:
            raise FileNotFoundError(f"svm_model.pkl not found at {svm_path}")
        
        knn_path = os.path.join(BACKEND_DIR, "knn_model.pkl")
        if os.path.exists(knn_path):
            knn_model = joblib.load(knn_path)
            print("✓ Loaded KNN model")
        else:
            raise FileNotFoundError(f"knn_model.pkl not found at {knn_path}")
        
        rf_path = os.path.join(BACKEND_DIR, "rf_model.pkl")
        if os.path.exists(rf_path):
            rf_model = joblib.load(rf_path)
            print("✓ Loaded Random Forest model")
        else:
            raise FileNotFoundError(f"rf_model.pkl not found at {rf_path}")
        
        lr_path = os.path.join(BACKEND_DIR, "lr_model.pkl")
        if os.path.exists(lr_path):
            lr_model = joblib.load(lr_path)
            print("✓ Loaded Logistic Regression model")
        else:
            raise FileNotFoundError(f"lr_model.pkl not found at {lr_path}")
        
        print("✓ All models loaded successfully!")
        
    except Exception as e:
        print(f"❌ Error loading models: {str(e)}")
        raise

# Load models on startup
@app.on_event("startup")
async def startup_event():
    try:
        load_models()
    except Exception as e:
        print(f"Warning: Could not load all models: {str(e)}")
        print("Server will start but predictions may not work until models are available.")

def extract_features(image: Image.Image):
    """Extract features from image using ResNet50"""
    image_tensor = transform(image).unsqueeze(0).to(device)
    
    with torch.no_grad():
        features = resnet_model(image_tensor)
    
    return features.cpu().numpy()

def ensemble_predict(features_pca):
    """Perform ensemble prediction using weighted voting"""
    try:
        # Get predictions from each model
        svm_probs = svm_model.predict_proba(features_pca)
        knn_probs = knn_model.predict_proba(features_pca)
        rf_probs = rf_model.predict_proba(features_pca)
        lr_probs = lr_model.predict_proba(features_pca)
        
        # Calculate individual accuracies (you can adjust these based on validation results)
        # Using equal weights for now, but you can update based on your validation accuracies
        svm_accuracy = 0.95
        knn_accuracy = 0.92
        rf_accuracy = 0.94
        lr_accuracy = 0.93
        
        weights = [svm_accuracy, knn_accuracy, rf_accuracy, lr_accuracy]
        
        # Weighted ensemble
        ensemble_probs = (
            weights[0] * svm_probs +
            weights[1] * knn_probs +
            weights[2] * rf_probs +
            weights[3] * lr_probs
        )
        
        # Normalize probabilities
        ensemble_probs = ensemble_probs / sum(weights)
        
        # Get predicted class
        predicted_class_idx = np.argmax(ensemble_probs, axis=1)[0]
        predicted_class = class_names[predicted_class_idx]
        
        # Get probabilities for each class
        class_probabilities = ensemble_probs.tolist()
        
        return predicted_class, class_probabilities
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

@app.get("/")
async def root():
    return {
        "message": "Bird vs Drone Classification API",
        "status": "running",
        "endpoint": "/getModelOutputs/"
    }

@app.post("/getModelOutputs/")
async def get_model_outputs(file: UploadFile = File(...)):
    """
    Accept an image file (spectrogram) and return bird vs drone classification
    """
    try:
        # Validate file type
        if not file.content_type.startswith("image/"):
            raise HTTPException(status_code=400, detail="File must be an image")
        
        # Read and process image
        image_data = await file.read()
        image = Image.open(io.BytesIO(image_data)).convert("RGB")
        
        # Check if models are loaded
        if resnet_model is None or pca_model is None:
            raise HTTPException(
                status_code=503, 
                detail="Models not loaded. Please ensure all model files are in the Backend directory."
            )
        
        # Extract features using ResNet50
        features = extract_features(image)
        
        # Apply PCA transformation
        features_pca = pca_model.transform(features)
        
        # Get ensemble prediction
        predicted_class, class_probabilities = ensemble_predict(features_pca)
        
        # Format response as expected by frontend
        response = {
            "body": json.dumps({
                "predicted_class": predicted_class,
                "class_probabilities": class_probabilities,
                "confidence": float(max(class_probabilities[0])) * 100
            })
        }
        
        return response
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Processing error: {str(e)}")

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    models_status = {
        "resnet": resnet_model is not None,
        "pca": pca_model is not None,
        "svm": svm_model is not None,
        "knn": knn_model is not None,
        "rf": rf_model is not None,
        "lr": lr_model is not None
    }
    
    all_loaded = all(models_status.values())
    
    return {
        "status": "healthy" if all_loaded else "degraded",
        "models_loaded": models_status,
        "device": str(device)
    }

if __name__ == "__main__":
    import uvicorn
    print("Starting server on http://127.0.0.1:8000")
    print("Make sure the following model files are in the Backend directory:")
    print("  - resnet50_best_model.pth (optional)")
    print("  - pca_model.pkl")
    print("  - svm_model.pkl")
    print("  - knn_model.pkl")
    print("  - rf_model.pkl")
    print("  - lr_model.pkl")
    uvicorn.run(app, host="127.0.0.1", port=8000)
