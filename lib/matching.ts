import { Resident } from '@/types/resident';
import { Provider } from '@/types/provider';
import { ResidentMatch } from '@/types/resident';

export interface MatchCriteria {
  careLevel: number;
  paymentType: number;
  location: number;
  availability: number;
  specialties: number;
  responseTime: number;
}

const DEFAULT_WEIGHTS: MatchCriteria = {
  careLevel: 30,
  paymentType: 25,
  location: 15,
  availability: 15,
  specialties: 10,
  responseTime: 5,
};

export function calculateMatchScore(
  resident: Resident,
  provider: Provider,
  weights: MatchCriteria = DEFAULT_WEIGHTS
): { score: number; reasons: string[] } {
  let score = 0;
  const reasons: string[] = [];

  // Care Level Match (30 points)
  if (provider.acceptedCareLevels.includes(resident.careLevel)) {
    score += weights.careLevel;
    reasons.push(`Accepts ${resident.careLevel} care level`);
  } else {
    reasons.push(`Does not accept ${resident.careLevel} care level`);
  }

  // Payment Type Match (25 points)
  if (provider.acceptedPaymentTypes.includes(resident.paymentType)) {
    score += weights.paymentType;
    reasons.push(`Accepts ${resident.paymentType} payment`);
  } else {
    reasons.push(`Does not accept ${resident.paymentType} payment`);
  }

  // Availability (15 points)
  if (provider.availability.acceptingNewResidents && provider.availability.availableBeds > 0) {
    score += weights.availability;
    reasons.push(`${provider.availability.availableBeds} bed(s) available`);
  } else if (provider.availability.waitlistLength < 5) {
    score += weights.availability * 0.5;
    reasons.push(`Short waitlist (${provider.availability.waitlistLength} residents)`);
  } else {
    reasons.push(`Limited availability (waitlist: ${provider.availability.waitlistLength})`);
  }

  // Location Proximity (15 points) - simplified for now
  const residentCity = resident.facilityName?.split(',')[0] || '';
  const providerCity = provider.areaCity.split(',')[0];
  if (residentCity.toLowerCase() === providerCity.toLowerCase()) {
    score += weights.location;
    reasons.push(`Same city: ${providerCity}`);
  } else {
    score += weights.location * 0.5;
    reasons.push(`Nearby: ${providerCity}`);
  }

  // Specialties Match (10 points)
  const matchingSpecialties = resident.medicalConditions.filter(condition =>
    provider.specialties.some(specialty =>
      specialty.toLowerCase().includes(condition.toLowerCase()) ||
      condition.toLowerCase().includes(specialty.toLowerCase())
    )
  );
  if (matchingSpecialties.length > 0) {
    score += weights.specialties;
    reasons.push(`Specializes in: ${matchingSpecialties.join(', ')}`);
  }

  // Response Time (5 points)
  if (provider.responseTime < 24) {
    score += weights.responseTime;
    reasons.push(`Fast response time (< 24 hours)`);
  } else if (provider.responseTime < 48) {
    score += weights.responseTime * 0.5;
    reasons.push(`Moderate response time (< 48 hours)`);
  }

  // Additional bonuses
  if (provider.rating && provider.rating >= 4.5) {
    score += 5;
    reasons.push(`Highly rated (${provider.rating}/5)`);
  }

  // Penalties
  if (provider.availability.waitlistLength > 10) {
    score -= 10;
    reasons.push(`Long waitlist may delay placement`);
  }

  return {
    score: Math.max(0, Math.min(100, Math.round(score))),
    reasons,
  };
}

export function findMatches(
  resident: Resident,
  providers: Provider[],
  limit: number = 10
): ResidentMatch[] {
  const matches = providers
    .map(provider => {
      const { score, reasons } = calculateMatchScore(resident, provider);
      return {
        id: `${resident.id}-${provider.id}`,
        residentId: resident.id,
        providerId: provider.id,
        matchScore: score,
        matchReasons: reasons,
        status: 'Pending' as const,
        createdAt: new Date().toISOString(),
      };
    })
    .filter(match => match.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, limit);

  return matches;
}

