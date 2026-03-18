import cv2
import numpy as np

def detect_objects(image):
    """
    Simulates Mask R-CNN instance segmentation.
    In a real implementation, you would load a pretrained model:
    model = torchvision.models.detection.maskrcnn_resnet50_fpn(pretrained=True)
    """
    # For demonstration, we use simple contour detection to simulate segmentation
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    blur = cv2.GaussianBlur(gray, (5, 5), 0)
    _, thresh = cv2.threshold(blur, 0, 255, cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU)
    
    contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    
    masks = []
    boxes = []
    
    for cnt in contours:
        if cv2.contourArea(cnt) > 1000: # Filter small noise
            x, y, w, h = cv2.boundingRect(cnt)
            mask = np.zeros(image.shape[:2], dtype=np.uint8)
            cv2.drawContours(mask, [cnt], -1, 255, -1)
            masks.append(mask)
            boxes.append((x, y, x + w, y + h))
            
    return masks, boxes
