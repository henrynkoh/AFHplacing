import { AFHProvider } from './index';

export interface Provider extends AFHProvider {
  availability: {
    availableBeds: number;
    totalBeds: number;
    acceptingNewResidents: boolean;
    waitlistLength: number;
  };
  specialties: string[];
  acceptedCareLevels: ('Independent' | 'Assisted' | 'Memory Care' | 'Skilled Nursing' | 'Dementia Care')[];
  acceptedPaymentTypes: ('Medicaid' | 'Private Pay' | 'Medicare' | 'Mixed')[];
  services: string[];
  restrictions: {
    gender?: 'Male Only' | 'Female Only';
    ageRange?: { min: number; max: number };
    mobilityLevels?: string[];
    behavioralRestrictions?: string[];
  };
  responseTime: number; // hours
  averagePlacementTime: number; // days
  rating?: number;
  reviews?: number;
  lastUpdated: string;
}

export interface ProviderPreference {
  providerId: string;
  preferredCareLevels: string[];
  preferredPaymentTypes: string[];
  preferredAgeRange?: { min: number; max: number };
  preferredGender?: string;
  maxWaitlistLength: number;
  minRating?: number;
}

