import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, NutritionData } from "../types";
import nutritionDataRaw from "../data/nutrition.json";

const nutritionData = nutritionDataRaw as NutritionData[];

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeImage(base64Image: string): Promise<AnalysisResult[]> {
  const model = "gemini-3-flash-preview";

  const prompt = `
    Analyze the provided image of fruits and vegetables.
    For each distinct fruit or vegetable detected:
    1. Identify its name (e.g., "Apple", "Banana", "Carrot").
    2. Provide a confidence score (0-1).
    3. Analyze texture: "Smooth", "Rough", or "Wrinkled".
    4. Estimate moisture: "High", "Medium", or "Low".
    5. Estimate its volume in cubic centimeters (cm3).
    6. Provide a bounding box in normalized coordinates (0-1000) as {x, y, width, height}.
    
    Return the results as a JSON array.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: [
      {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image.split(",")[1],
            },
          },
        ],
      },
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            texture: { type: Type.STRING, enum: ["Smooth", "Rough", "Wrinkled"] },
            moisture: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
            estimatedVolume: { type: Type.NUMBER },
            boundingBox: {
              type: Type.OBJECT,
              properties: {
                x: { type: Type.NUMBER },
                y: { type: Type.NUMBER },
                width: { type: Type.NUMBER },
                height: { type: Type.NUMBER },
              },
              required: ["x", "y", "width", "height"],
            },
          },
          required: ["name", "confidence", "texture", "moisture", "estimatedVolume", "boundingBox"],
        },
      },
    },
  });

  const rawResults = JSON.parse(response.text || "[]");

  return rawResults.map((res: any, index: number) => {
    // Find matching nutrition data
    const nutrition = nutritionData.find(
      (n) => n.name.toLowerCase() === res.name.toLowerCase()
    ) || {
      name: res.name,
      calories: 50, // Default values if not found
      carbs: 10,
      protein: 1,
      fiber: 2,
      density: 1.0,
    };

    // Calculate weight: weight = volume * density
    const estimatedWeight = res.estimatedVolume * (nutrition.density || 1.0);

    // Calculate nutrients based on weight (per 100g)
    const factor = estimatedWeight / 100;

    return {
      id: `${res.name}-${index}`,
      ...res,
      estimatedWeight,
      nutrients: {
        calories: Math.round(nutrition.calories * factor),
        carbs: Math.round(nutrition.carbs * factor * 10) / 10,
        protein: Math.round(nutrition.protein * factor * 10) / 10,
        fiber: Math.round(nutrition.fiber * factor * 10) / 10,
      },
    };
  });
}
