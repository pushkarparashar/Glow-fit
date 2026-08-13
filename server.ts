import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

const PORT = 3000;

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

const analysisResponseSchema = {
  type: Type.OBJECT,
  properties: {
    facialSummary: {
      type: Type.OBJECT,
      properties: {
        detectedSkinType: { type: Type.STRING },
        detectedFaceShape: { type: Type.STRING },
        skinToneUndertone: { type: Type.STRING },
        primaryConcernsIdentified: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        barrierHealthScore: { type: Type.INTEGER },
        glowIndex: { type: Type.INTEGER },
        overallAnalysisText: { type: Type.STRING },
      },
      required: [
        "detectedSkinType",
        "detectedFaceShape",
        "skinToneUndertone",
        "primaryConcernsIdentified",
        "barrierHealthScore",
        "glowIndex",
        "overallAnalysisText",
      ],
    },
    skincareRoutine: {
      type: Type.OBJECT,
      properties: {
        morning: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              stepNumber: { type: Type.INTEGER },
              title: { type: Type.STRING },
              category: { type: Type.STRING },
              recommendedIngredients: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              instructions: { type: Type.STRING },
              proTip: { type: Type.STRING },
              timeOfDay: { type: Type.STRING },
            },
            required: [
              "stepNumber",
              "title",
              "category",
              "recommendedIngredients",
              "instructions",
              "proTip",
              "timeOfDay",
            ],
          },
        },
        evening: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              stepNumber: { type: Type.INTEGER },
              title: { type: Type.STRING },
              category: { type: Type.STRING },
              recommendedIngredients: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              instructions: { type: Type.STRING },
              proTip: { type: Type.STRING },
              timeOfDay: { type: Type.STRING },
            },
            required: [
              "stepNumber",
              "title",
              "category",
              "recommendedIngredients",
              "instructions",
              "proTip",
              "timeOfDay",
            ],
          },
        },
        weekly: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              stepNumber: { type: Type.INTEGER },
              title: { type: Type.STRING },
              category: { type: Type.STRING },
              recommendedIngredients: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              instructions: { type: Type.STRING },
              proTip: { type: Type.STRING },
              timeOfDay: { type: Type.STRING },
            },
            required: [
              "stepNumber",
              "title",
              "category",
              "recommendedIngredients",
              "instructions",
              "proTip",
              "timeOfDay",
            ],
          },
        },
        keyDoAndDonts: {
          type: Type.OBJECT,
          properties: {
            dos: { type: Type.ARRAY, items: { type: Type.STRING } },
            donts: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["dos", "donts"],
        },
      },
      required: ["morning", "evening", "weekly", "keyDoAndDonts"],
    },
    dietPlan: {
      type: Type.OBJECT,
      properties: {
        dietStrategyName: { type: Type.STRING },
        overview: { type: Type.STRING },
        superfoods: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              benefits: { type: Type.STRING },
              nutrients: { type: Type.ARRAY, items: { type: Type.STRING } },
              iconCategory: { type: Type.STRING },
            },
            required: ["name", "benefits", "nutrients", "iconCategory"],
          },
        },
        foodsToAvoid: { type: Type.ARRAY, items: { type: Type.STRING } },
        hydrationAdvice: { type: Type.STRING },
        mealPlanSample: {
          type: Type.OBJECT,
          properties: {
            breakfast: { type: Type.STRING },
            lunch: { type: Type.STRING },
            dinner: { type: Type.STRING },
            snacks: { type: Type.ARRAY, items: { type: Type.STRING } },
            skinElixirRecipe: { type: Type.STRING },
          },
          required: [
            "breakfast",
            "lunch",
            "dinner",
            "snacks",
            "skinElixirRecipe",
          ],
        },
      },
      required: [
        "dietStrategyName",
        "overview",
        "superfoods",
        "foodsToAvoid",
        "hydrationAdvice",
        "mealPlanSample",
      ],
    },
    faceContouringAndMassage: {
      type: Type.OBJECT,
      properties: {
        faceShapeInsight: { type: Type.STRING },
        techniques: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              targetArea: { type: Type.STRING },
              benefits: { type: Type.STRING },
              steps: { type: Type.ARRAY, items: { type: Type.STRING } },
              recommendedTool: { type: Type.STRING },
            },
            required: [
              "name",
              "targetArea",
              "benefits",
              "steps",
              "recommendedTool",
            ],
          },
        },
      },
      required: ["faceShapeInsight", "techniques"],
    },
  },
  required: [
    "facialSummary",
    "skincareRoutine",
    "dietPlan",
    "faceContouringAndMassage",
  ],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "25mb" }));

  // API Route: Analyze Face & Generate Routine + Diet
  app.post("/api/analyze-face", async (req, res) => {
    try {
      const { imageBase64, mimeType, questionnaire } = req.body || {};
      const ai = getGeminiClient();

      const systemPrompt = `You are a world-class holistic dermatologist and clinical nutritionist specializing in aesthetic skin analysis, gut-skin axis dietology, and facial ergonomics.
Your task is to analyze the user's face (if image is provided) and questionnaire input to generate an accurate, hyper-personalized, evidence-based skincare routine, tailored nutrient-rich diet plan, and facial massage contouring routine matching their specific face shape and skin needs.

Guidance:
1. Examine facial features carefully (skin type indicators like oiliness or flakiness, undertones, dark circles, redness, pore visibility, face shape e.g. oval, round, square, heart, diamond).
2. Recommend specific active ingredients (e.g., Niacinamide, Hyaluronic acid, Centella Asiatica, Azelaic acid, Vitamin C, Retinoids, Zinc) with clear AM/PM steps and weekly treatments.
3. Recommend a targeted diet strategy (e.g. Anti-Inflammatory Sebum Balance, Collagen-Boosting Hydration, Gut-Microbiome Repair) with specific skin superfoods, foods to limit, hydration goals, and delicious sample meals.
4. Recommend facial massage & Gua Sha contouring techniques tailored specifically to their face shape to promote lymphatic drainage, cheekbone sculpt, or jawline definition.
5. Provide actionable, practical advice. Be reassuring, encouraging, and detailed.`;

      const promptText = `Please analyze my face and preferences based on the provided data:
User Questionnaire:
- Self-reported Skin Type: ${questionnaire?.skinType || "Not specified"}
- Primary Concerns: ${Array.isArray(questionnaire?.primaryConcerns) ? questionnaire.primaryConcerns.join(", ") : "General glow and skin health"}
- Face Shape: ${questionnaire?.faceShape || "Auto-detect from image"}
- Age Group: ${questionnaire?.ageGroup || "20-30"}
- Diet Preference: ${questionnaire?.dietPreference || "Balanced"}
- Water Intake: ${questionnaire?.waterIntakeLiters || 2} Liters/day
- Sleep Hours: ${questionnaire?.sleepHours || 7} Hours/night
- Climate: ${questionnaire?.climate || "Temperate"}
- Additional Notes/Goals: ${questionnaire?.additionalNotes || "None"}

Generate a complete JSON response according to the schema provided.`;

      let contents: any;
      if (imageBase64) {
        const imagePart = {
          inlineData: {
            data: imageBase64.replace(/^data:image\/\w+;base64,/, ""),
            mimeType: mimeType || "image/jpeg",
          },
        };
        contents = {
          parts: [imagePart, { text: promptText }],
        };
      } else {
        contents = promptText;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents,
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          responseSchema: analysisResponseSchema,
          temperature: 0.7,
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("No response generated from Gemini API.");
      }

      const data = JSON.parse(responseText);
      return res.json({ success: true, result: data });
    } catch (err: any) {
      console.error("Error in /api/analyze-face:", err);
      return res.status(500).json({
        success: false,
        error: err?.message || "Failed to analyze facial profile and diet.",
      });
    }
  });

  // API Route: AI Assistant Chat
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history, context } = req.body || {};
      const ai = getGeminiClient();

      const systemPrompt = `You are GlowFit AI, an empathetic, expert skincare expert and nutritionist.
The user is asking questions about their personalized skincare routine, skin-glowing diet, ingredients, or facial contouring massage.
${context ? `User's Current Profile Context:\n${JSON.stringify(context)}` : ""}

Provide concise, friendly, highly informative, and actionable responses. Use clean bullet points and clear formatting where helpful.`;

      const contentsList: any[] = [];
      if (Array.isArray(history)) {
        for (const msg of history) {
          contentsList.push({
            role: msg.sender === "user" ? "user" : "model",
            parts: [{ text: msg.text }],
          });
        }
      }

      contentsList.push({
        role: "user",
        parts: [{ text: message || "Hello" }],
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: contentsList,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        },
      });

      return res.json({ success: true, text: response.text });
    } catch (err: any) {
      console.error("Error in /api/chat:", err);
      return res.status(500).json({
        success: false,
        error: err?.message || "Failed to process chat query.",
      });
    }
  });

  // API Route: Ingredient & Food Safety Check
  app.post("/api/ingredient-check", async (req, res) => {
    try {
      const { itemQuery } = req.body || {};
      const ai = getGeminiClient();

      const prompt = `Perform an ingredient / food item compatibility check for skincare and facial glow.
Item or combination: "${itemQuery}"

Explain in simple terms:
1. What it is and how it affects the skin/body.
2. Benefits for skin barrier, acne, collagen, or hydration.
3. Potential interactions, warnings, or best timing (e.g. AM vs PM, food pairs).
4. Who should use or avoid it.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction:
            "You are a cosmetic chemist and nutritional science expert.",
          temperature: 0.6,
        },
      });

      return res.json({ success: true, text: response.text });
    } catch (err: any) {
      console.error("Error in /api/ingredient-check:", err);
      return res.status(500).json({
        success: false,
        error: err?.message || "Failed to check ingredient.",
      });
    }
  });

  // Serve Vite in development mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
