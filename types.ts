
export interface DonorStats {
  bloodDonations: number;
  organStatus: 'Pledged' | 'Not Pledged';
  lastDonationDate: string;
  verifiedHemoglobin: number;
  lastLabSync: string;
}

export interface User {
  name: string;
  bloodGroup: string;
  stats: DonorStats;
  badges: string[];
}

export interface PotentialDonor {
  id: string;
  initials: string;
  bloodGroup: string;
  distanceKm: number;
  lastDonated: string;
  verifiedStatus: boolean;
}

export interface HospitalPartner {
  name: string;
  location: string;
  address: string;
  recognisedCode: string; // State-recognised registration code
  availabilityStatus: 'High' | 'Low' | 'Medium';
  contactSupport: string;
}

export interface PredictionResult {
  probability: number;
  estimatedWaitTime: string;
  compatibilityScore: number;
  factors: {
    inventory: string;
    logistics: string;
    biological: string;
  };
  recommendations: string[];
  potentialDonors: PotentialDonor[];
  hospitalPartners: HospitalPartner[];
}

export interface EligibilityRequest {
  age: number;
  weight: number;
  hemoglobin: number;
  lastDonationDate: string;
  chronicDisease: boolean;
}

export interface EligibilityResponse {
  eligible: boolean;
  riskLevel: "Low" | "Medium" | "High";
  message: string;
}
