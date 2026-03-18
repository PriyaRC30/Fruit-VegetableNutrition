import streamlit as st
import cv2
import numpy as np
import json
import os
from PIL import Image
from utils.segmentation import detect_objects
from utils.classification import classify_fruit
from utils.texture import analyze_texture
from utils.moisture import estimate_moisture
from utils.volume import estimate_weight

# Page Configuration
st.set_page_config(page_title="Fruit & Veggie Nutrition Analyzer", layout="wide")

# Load Nutrition Data
def load_nutrition():
    with open('data/nutrition.json', 'r') as f:
        return json.load(f)

nutrition_db = load_nutrition()

st.title("🍎 Fruit & Vegetable Nutrition Analysis System")
st.markdown("---")

# Sidebar for Search
st.sidebar.header("🔍 Nutrient Search")
search_query = st.sidebar.text_input("Search (e.g. 'High protein', 'Apple')")
if search_query:
    st.sidebar.subheader("Results")
    # Simple search logic
    for item in nutrition_db:
        if search_query.lower() in item['name'].lower():
            st.sidebar.write(f"**{item['name']}**: {item['calories']} kcal")

# Main Upload Section
uploaded_file = st.file_uploader("Upload an image containing fruits or vegetables", type=["jpg", "jpeg", "png"])

if uploaded_file is not None:
    # Convert to OpenCV format
    file_bytes = np.asarray(bytearray(uploaded_file.read()), dtype=np.uint8)
    image = cv2.imdecode(file_bytes, 1)
    image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    
    col1, col2 = st.columns([1, 1])
    
    with col1:
        st.subheader("Original Image")
        st.image(image_rgb, use_column_width=True)

    with st.spinner("Processing AI Pipeline..."):
        # 1. Segmentation
        masks, boxes = detect_objects(image)
        
        results = []
        for i, (mask, box) in enumerate(zip(masks, boxes)):
            x1, y1, x2, y2 = box
            roi = image[y1:y2, x1:x2]
            
            # 2. Classification
            label, confidence = classify_fruit(roi)
            
            # 3. Feature Extraction
            texture = analyze_texture(roi)
            moisture = estimate_moisture(roi)
            
            # 4. Volume & Weight
            weight = estimate_weight(roi, label)
            
            # 5. Nutrition Calculation
            nutrients = next((item for item in nutrition_db if item["name"].lower() == label.lower()), None)
            if nutrients:
                factor = weight / 100
                calc_nutrients = {
                    "calories": nutrients["calories"] * factor,
                    "protein": nutrients["protein"] * factor,
                    "carbs": nutrients["carbs"] * factor,
                    "fiber": nutrients["fiber"] * factor
                }
            else:
                calc_nutrients = None

            results.append({
                "label": label,
                "confidence": confidence,
                "texture": texture,
                "moisture": moisture,
                "weight": weight,
                "nutrients": calc_nutrients,
                "roi": cv2.cvtColor(roi, cv2.COLOR_BGR2RGB)
            })

    with col2:
        st.subheader("Analysis Results")
        if not results:
            st.warning("No objects detected.")
        else:
            for i, res in enumerate(results):
                with st.expander(f"Object {i+1}: {res['label']} ({res['confidence']:.2f})", expanded=True):
                    c1, c2 = st.columns([1, 2])
                    with c1:
                        st.image(res['roi'], use_column_width=True)
                    with c2:
                        st.write(f"**Texture:** {res['texture']}")
                        st.write(f"**Moisture:** {res['moisture']}")
                        st.write(f"**Est. Weight:** {res['weight']:.1f}g")
                        if res['nutrients']:
                            st.write("**Nutrients (Calculated):**")
                            st.json(res['nutrients'])
                        else:
                            st.info("Nutrition data not available for this item.")

st.markdown("---")
st.info("Note: This is an offline system. Ensure models are placed in the `models/` directory.")
