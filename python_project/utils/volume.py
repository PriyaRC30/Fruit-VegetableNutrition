import cv2
import numpy as np

# Density mapping (g/cm3)
DENSITY = {
    "Apple": 0.8,
    "Banana": 0.95,
    "Orange": 1.0,
    "Carrot": 1.03,
    "Tomato": 0.94,
    "Broccoli": 0.4,
    "Potato": 1.05
}

def estimate_weight(roi, label):
    """
    Estimates weight using contour area as a proxy for volume.
    """
    gray = cv2.cvtColor(roi, cv2.COLOR_BGR2GRAY)
    _, thresh = cv2.threshold(gray, 127, 255, cv2.THRESH_BINARY)
    area = np.sum(thresh == 255)
    
    # Simple approximation: Volume proportional to area^(3/2)
    # Scale factor depends on camera distance (simulated here)
    scale_factor = 0.001 
    volume = (area ** 1.5) * scale_factor
    
    density = DENSITY.get(label, 1.0)
    weight = volume * density
    
    return weight
