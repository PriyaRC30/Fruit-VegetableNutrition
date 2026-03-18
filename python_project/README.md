# Fruit & Vegetable Nutrition Analysis System

This is a production-ready offline analysis system for fruits and vegetables.

## Setup Instructions (VS Code)

1. **Prerequisites:**
   - Install Python 3.8+
   - Install VS Code

2. **Installation:**
   - Open the project folder in VS Code.
   - Open a terminal and create a virtual environment:
     ```bash
     python -m venv venv
     source venv/bin/activate  # On Windows: venv\Scripts\activate
     ```
   - Install dependencies:
     ```bash
     pip install -r requirements.txt
     ```

3. **Models:**
   - Place your trained `classifier.pth` in the `models/` directory.
   - The system is configured to use simulation mode if models are missing, but for production, ensure PyTorch models are loaded in `utils/classification.py`.

4. **Running the App:**
   - Run the Streamlit application:
     ```bash
     streamlit run main.py
     ```

## Features
- **Instance Segmentation:** Detects multiple fruits in one image.
- **Texture Analysis:** Uses GLCM for surface classification.
- **Moisture Estimation:** HSV-based analysis.
- **Nutrition:** Local dataset mapping with weight-based calculation.
- **Search:** Filter foods by nutrient profile.
