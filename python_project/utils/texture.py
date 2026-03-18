import cv2
import numpy as np
from skimage.feature import graycomatrix, graycoprops

def analyze_texture(roi):
    """
    Analyzes texture using GLCM (Gray Level Co-occurrence Matrix).
    """
    gray = cv2.cvtColor(roi, cv2.COLOR_BGR2GRAY)
    
    # Compute GLCM
    glcm = graycomatrix(gray, distances=[5], angles=[0], levels=256, symmetric=True, normed=True)
    
    contrast = graycoprops(glcm, 'contrast')[0, 0]
    homogeneity = graycoprops(glcm, 'homogeneity')[0, 0]
    
    if contrast < 50 and homogeneity > 0.8:
        return "Smooth"
    elif contrast > 200:
        return "Wrinkled"
    else:
        return "Rough"
