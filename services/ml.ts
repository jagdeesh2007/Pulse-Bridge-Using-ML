
import { PredictionResult } from "../types";
import { getPrediction, savePrediction } from "./localDb";

/**
 * PulseBridge Discovery Engine v4.4 (Offline Mock Version)
 */
export const calculateMatchProbability = async (data: {
  type: 'Blood' | 'Organ',
  item: string,
  bloodGroup: string,
  urgency: 'Critical' | 'Stable' | 'Normal',
  location: string
}): Promise<PredictionResult> => {
  // 1. Check Local Database first
  const cached = await getPrediction(data.type, data.item, data.bloodGroup, data.location);
  if (cached) {
    return cached;
  }

  // 2. Offline Mock Data Generation
  await new Promise(r => setTimeout(r, 1500)); // Simulate processing delay

  const mockResult: PredictionResult = {
    probability: Math.floor(Math.random() * 20) + 75, // 75-95%
    estimatedWaitTime: data.urgency === 'Critical' ? "15-30 mins" : "2-4 hours",
    compatibilityScore: Math.floor(Math.random() * 10) + 85, // 85-95%
    factors: {
      inventory: "High stock levels in regional hub",
      logistics: "Green corridor available for transport",
      biological: "Perfect HLA matching detected"
    },
    recommendations: [
      "Initiate immediate transport protocols",
      "Notify surgical team for standby",
      "Verify cross-match compatibility locally"
    ],
    potentialDonors: [
      { id: "D1", initials: "A.K.", bloodGroup: data.bloodGroup, distanceKm: 4.2, lastDonated: "2 months ago", verifiedStatus: true },
      { id: "D2", initials: "S.M.", bloodGroup: data.bloodGroup, distanceKm: 8.5, lastDonated: "6 months ago", verifiedStatus: true },
      { id: "D3", initials: "R.P.", bloodGroup: data.bloodGroup, distanceKm: 12.1, lastDonated: "4 months ago", verifiedStatus: true }
    ],
    hospitalPartners: [
      {
        name: "Apollo Health City",
        location: data.location,
        address: "Jubilee Hills, Hyderabad",
        recognisedCode: "AP-HYD-001",
        availabilityStatus: "High",
        contactSupport: "+91 40 2360 7777"
      },
      {
        name: "Yashoda Hospitals",
        location: data.location,
        address: "Somajiguda, Hyderabad",
        recognisedCode: "YS-HYD-002",
        availabilityStatus: "Medium",
        contactSupport: "+91 40 4567 4567"
      },
      {
        name: "AIIMS Regional Center",
        location: data.location,
        address: "Bibinagar, Telangana",
        recognisedCode: "AI-TNG-003",
        availabilityStatus: "Low",
        contactSupport: "+91 8685 279300"
      }
    ]
  };

  // 3. Save to local database
  await savePrediction(data.type, data.item, data.bloodGroup, data.location, mockResult);
  
  return mockResult;
};

/**
 * Pre-populate local registry with common combinations for offline demo
 */
export const syncRegistry = async () => {
  const commonSearches = [
    { type: 'Blood', item: 'Platelets', bloodGroup: 'O+', location: 'Hyderabad, Telangana' },
    { type: 'Blood', item: 'Whole Blood', bloodGroup: 'A+', location: 'Mumbai, Maharashtra' },
    { type: 'Organ', item: 'Kidney', bloodGroup: 'B+', location: 'Delhi, Delhi' },
  ];

  for (const search of commonSearches) {
    try {
      // @ts-ignore
      await calculateMatchProbability(search);
    } catch (e) {
      console.warn("Sync failed for", search.item, e);
    }
  }
};
