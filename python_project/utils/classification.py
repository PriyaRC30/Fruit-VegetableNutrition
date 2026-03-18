import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image

# Define labels based on your dataset
LABELS = ["Apple", "Banana", "Orange", "Carrot", "Tomato", "Broccoli", "Potato"]

def classify_fruit(roi_image):
    """
    Classifies the fruit/vegetable using a CNN model.
    """
    # In a real project, load your .pth file:
    # model = models.resnet18(pretrained=False)
    # model.fc = nn.Linear(512, len(LABELS))
    # model.load_state_dict(torch.load('models/classifier.pth'))
    # model.eval()
    
    # Simulation: Randomly pick a label for demonstration
    import random
    label = random.choice(LABELS)
    confidence = random.uniform(0.85, 0.99)
    
    return label, confidence
