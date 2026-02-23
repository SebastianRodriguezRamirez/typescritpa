import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

export async function generarDescripcion(producto) {

  try {

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `Crea una descripción comercial atractiva para este producto: ${producto}`
    });

    return response.text;

  } catch (error) {

    console.log("❌ Error IA:", error);
    return "Error generando descripción";
  }
}