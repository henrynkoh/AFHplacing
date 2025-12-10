export interface Resident {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  currentLocation: 'Hospital' | 'Rehab' | 'Nursing Home' | 'Other';
  facilityName?: string;
  admissionDate: string;
  dischargeDate?: string;
  medicalConditions: string[];
  careLevel: 'Independent' | 'Assisted' | 'Memory Care' | 'Skilled Nursing' | 'Dementia Care';
  mobilityLevel: 'Independent' | 'Assisted' | 'Wheelchair' | 'Bedbound';
  paymentType: 'Medicaid' | 'Private Pay' | 'Medicare' | 'Mixed';
  specialNeeds: string[];
  behavioralNeeds?: string[];
  dietaryRestrictions?: string[];
  medications?: string[];
  caseManagerId: string;
  caseManagerName: string;
  hospitalId?: string;
  hospitalName?: string;
  status: 'Pending Placement' | 'In Review' | 'Matched' | 'Placed' | 'On Hold';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ResidentMatch {
  id: string;
  residentId: string;
  providerId: string;
  matchScore: number;
  matchReasons: string[];
  status: 'Pending' | 'Accepted' | 'Rejected' | 'Placed';
  createdAt: string;
  reviewedAt?: string;
  notes?: string;
}

