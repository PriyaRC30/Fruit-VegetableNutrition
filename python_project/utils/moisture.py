import cv2
import numpy as np

def estimate_moisture(roi):
    """
    Estimates moisture based on HSV color space (Saturation and Value).
    """
    hsv = cv2.cvtColor(roi, cv2.COLOR_BGR2HSV)
    s = np.mean(hsv[:, :, 1])
    v = np.mean(hsv[:, :, 2])
    
    # Threshold logic
    if s > 150 and v > 100:
        return "High"
    elif s > 80:
        return "Medium"
    else:
        return "Low"
