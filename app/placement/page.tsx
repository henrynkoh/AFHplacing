"use client";

import { useState, useEffect } from "react";
import { Resident } from "@/types/resident";
import { Provider } from "@/types/provider";
import { ResidentMatch } from "@/types/resident";
import { findMatches } from "@/lib/matching";
import { sampleResidents, sampleProviders } from "@/lib/data";

export default function PlacementPage() {
  const [residents, setResidents] = useState<Resident[]>([]);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [selectedResident, setSelectedResident] = useState<Resident | null>(null);
  const [matches, setMatches] = useState<ResidentMatch[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load data - in production, this would be from an API
    setResidents(sampleResidents);
    setProviders(sampleProviders);
  }, []);

  const handleFindMatches = (resident: Resident) => {
    setLoading(true);
    setSelectedResident(resident);
    
    // Simulate API call delay
    setTimeout(() => {
      const foundMatches = findMatches(resident, providers);
      setMatches(foundMatches);
      setLoading(false);
    }, 500);
  };

  const handleAcceptMatch = (match: ResidentMatch) => {
    // In production, this would update the database
    setMatches(prev => prev.map(m => 
      m.id === match.id ? { ...m, status: 'Accepted' as const } : m
    ));
    alert(`Match accepted! Contact provider to proceed with placement.`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Resident Placement Matching
          </h1>
          <p className="text-gray-600">
            Match residents with appropriate AFH providers based on care needs and availability
          </p>
        </div>

        {/* Residents List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Residents Pending Placement
            </h2>
            <div className="space-y-4">
              {residents.map((resident) => (
                <div
                  key={resident.id}
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                    selectedResident?.id === resident.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                  onClick={() => handleFindMatches(resident)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg text-gray-900">
                        {resident.firstName} {resident.lastName}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Age {resident.age} • {resident.gender}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        resident.priority === 'Urgent'
                          ? 'bg-red-100 text-red-800'
                          : resident.priority === 'High'
                          ? 'bg-orange-100 text-orange-800'
                          : resident.priority === 'Medium'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {resident.priority}
                    </span>
                  </div>
                  <div className="mt-2 space-y-1">
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Location:</span> {resident.facilityName}
                    </p>
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Care Level:</span> {resident.careLevel}
                    </p>
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Payment:</span> {resident.paymentType}
                    </p>
                    {resident.dischargeDate && (
                      <p className="text-sm text-red-600 font-medium">
                        Discharge: {new Date(resident.dischargeDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Matches Display */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              {selectedResident
                ? `Matches for ${selectedResident.firstName} ${selectedResident.lastName}`
                : 'Select a resident to find matches'}
            </h2>

            {loading && (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
                <p className="mt-4 text-gray-600">Finding best matches...</p>
              </div>
            )}

            {!loading && matches.length > 0 && (
              <div className="space-y-4">
                {matches.map((match) => {
                  const provider = providers.find(p => p.id === match.providerId);
                  if (!provider) return null;

                  return (
                    <div
                      key={match.id}
                      className="border-2 rounded-lg p-4 border-gray-200 hover:border-blue-300 transition-all"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900">
                            {provider.businessName}
                          </h3>
                          <p className="text-sm text-gray-600">{provider.areaCity}</p>
                        </div>
                        <div className="text-right">
                          <div
                            className={`text-2xl font-bold ${
                              match.matchScore >= 80
                                ? 'text-green-600'
                                : match.matchScore >= 60
                                ? 'text-yellow-600'
                                : 'text-orange-600'
                            }`}
                          >
                            {match.matchScore}%
                          </div>
                          <div className="text-xs text-gray-500">Match Score</div>
                        </div>
                      </div>

                      <div className="mb-3">
                        <p className="text-sm font-medium text-gray-700 mb-1">Why this match:</p>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {match.matchReasons.slice(0, 3).map((reason, idx) => (
                            <li key={idx} className="flex items-start">
                              <span className="text-green-500 mr-2">✓</span>
                              {reason}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                        <div>
                          <span className="text-gray-600">Available Beds:</span>
                          <span className="font-semibold ml-1 text-gray-900">
                            {provider.availability.availableBeds}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600">Response Time:</span>
                          <span className="font-semibold ml-1 text-gray-900">
                            {provider.responseTime}h
                          </span>
                        </div>
                        {provider.rating && (
                          <div>
                            <span className="text-gray-600">Rating:</span>
                            <span className="font-semibold ml-1 text-gray-900">
                              {provider.rating}/5
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2 mt-4">
                        <button
                          onClick={() => handleAcceptMatch(match)}
                          className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                        >
                          Accept Match
                        </button>
                        <button className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-colors">
                          View Details
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {!loading && selectedResident && matches.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <p>No matches found for this resident.</p>
                <p className="text-sm mt-2">Try adjusting search criteria or check back later.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

