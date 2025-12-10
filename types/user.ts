export interface User {
  id: string;
  email: string;
  name: string;
  role: 'Case Manager' | 'Hospital Manager' | 'Provider' | 'Admin';
  organization?: string;
  phone?: string;
  createdAt: string;
}

export interface CaseManager extends User {
  role: 'Case Manager';
  activeResidents: number;
  totalPlacements: number;
  organization: string;
}

export interface HospitalManager extends User {
  role: 'Hospital Manager';
  hospitalName: string;
  department: string;
  activeDischarges: number;
  totalPlacements: number;
}

export interface ProviderUser extends User {
  role: 'Provider';
  providerId: string;
  providerName: string;
}

