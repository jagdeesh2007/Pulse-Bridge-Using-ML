
// Mocking Gemini for offline use
export const askPulse = async (query: string) => {
  const lowerQuery = query.toLowerCase();
  
  if (lowerQuery.includes("blood") || lowerQuery.includes("donate")) {
    return "PulseBridge makes blood donation easy! You can register as a donor in the 'Donor Dashboard' and find nearby blood banks using our 'Rapid Match Predictor'.";
  }
  
  if (lowerQuery.includes("organ") || lowerQuery.includes("transplant")) {
    return "Organ donation is a noble cause. PulseBridge tracks temperature-controlled organ transport in real-time to ensure safety and efficiency.";
  }
  
  if (lowerQuery.includes("hospital") || lowerQuery.includes("portal")) {
    return "Hospitals can manage their inventory and request resources through the 'Hospital Portal'. Our ML algorithms help prioritize urgent cases.";
  }

  if (lowerQuery.includes("match") || lowerQuery.includes("predictor")) {
    return "The Rapid Match Predictor uses ML to scan the health grid and find the best matches for patients based on blood group, location, and urgency.";
  }

  return "I'm Pulse, your PulseBridge assistant. I can help you with information about blood/organ donation, hospital resources, and our ML-powered matching system. How can I assist you today?";
};
