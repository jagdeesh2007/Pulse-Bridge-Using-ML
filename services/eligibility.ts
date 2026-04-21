
import { GoogleGenAI } from "@google/genai";
import { EligibilityRequest, EligibilityResponse } from "../types";

let genAI: GoogleGenAI | null = null;

const getAI = () => {
  const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey && !genAI) {
    console.warn("Gemini API key not found. AI-enhanced messaging will be disabled.");
    return null;
  }
  if (!genAI && apiKey) {
    genAI = new GoogleGenAI({ apiKey });
  }
  return genAI;
};

/**
 * AI-Powered Decision Tree for Donor Eligibility.
 * This simulates a 'POST /api/check-eligibility' endpoint.
 */
export const checkDonorEligibility = async (data: EligibilityRequest): Promise<EligibilityResponse> => {
  const { age, weight, hemoglobin, lastDonationDate, chronicDisease } = data;
  
  // 1. Calculate days since last donation
  const lastDate = new Date(lastDonationDate);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - lastDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  // 2. Core Decision Tree Logic
  let eligible = true;
  let riskLevel: "Low" | "Medium" | "High" = "Low";
  let reason = "";

  if (age < 18 || age > 60) {
    eligible = false;
    riskLevel = "High";
    reason = "Age outside standard donor window (18-60 years).";
  } else if (weight < 50) {
    eligible = false;
    riskLevel = "Medium";
    reason = "Weight is below the safe threshold of 50kg.";
  } else if (hemoglobin < 12.5) {
    eligible = false;
    riskLevel = "Medium";
    reason = "Hemoglobin level is below the minimum required 12.5 g/dL.";
  } else if (diffDays < 90) {
    eligible = false;
    riskLevel = "Low";
    reason = `Only ${diffDays} days since last donation. Minimum 90 days required.`;
  }

  if (chronicDisease) {
    riskLevel = "High";
    // If not already disqualified by other factors, chronic disease marks as high risk
    if (eligible) reason = "Reported medical conditions require high-priority specialist review.";
  }

  // 3. AI-Enhanced Recommendation
  const aiClient = getAI();
  if (aiClient) {
    try {
      const response = await aiClient.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate a concise, empathetic medical recommendation based on these donor eligibility results:
          - Eligible: ${eligible}
          - Risk Level: ${riskLevel}
          - Primary Finding: ${reason}
          - Age: ${age}, Weight: ${weight}kg, Hb: ${hemoglobin}g/dL, Chronic Disease: ${chronicDisease}
          
          Keep it to 2-3 short sentences.`,
        config: {
          systemInstruction: "You are a professional medical assistant for PulseBridge. Provide clear, empathetic guidance based on specific rules."
        }
      });

      return {
        eligible,
        riskLevel,
        message: response.text || "Calculation complete. Please review findings."
      };
    } catch (error) {
      console.error("AI Context Error:", error);
    }
  }

  // Fallback if AI is unavailable or fails
  return {
    eligible,
    riskLevel,
    message: reason || (eligible ? "You meet the immediate clinical requirements for donation. Please consult with a healthcare professional at your chosen site for final verification." : "Based on your current metrics, you do not meet the immediate criteria for donation.")
  };
};
