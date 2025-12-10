"use client";

import { useState, useEffect } from "react";
import { Provider } from "@/types/provider";
import { sampleProviders } from "@/lib/data";

export default function ProvidersPage() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCareLevel, setFilterCareLevel] = useState<string>("");
  const [filterPaymentType, setFilterPaymentType] = useState<string>("");

  useEffect(() => {
    setProviders(sampleProviders);
  }, []);

  const filteredProviders = providers.filter((provider) => {
    const matchesSearch =
      provider.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      provider.areaCity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      provider.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCareLevel =
      !filterCareLevel || provider.acceptedCareLevels.includes(filterCareLevel as any);

    const matchesPaymentType =
      !filterPaymentType || provider.acceptedPaymentTypes.includes(filterPaymentType as any);

    return matchesSearch && matchesCareLevel && matchesPaymentType;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">AFH Providers</h1>
          <p className="text-gray-600">
            Browse available Adult Family Home providers and their capabilities
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <input
                type="text"
                placeholder="Search by name, city, or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Care Level
              </label>
              <select
                value={filterCareLevel}
                onChange={(e) => setFilterCareLevel(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Care Levels</option>
                <option value="Independent">Independent</option>
                <option value="Assisted">Assisted</option>
                <option value="Memory Care">Memory Care</option>
                <option value="Skilled Nursing">Skilled Nursing</option>
                <option value="Dementia Care">Dementia Care</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Payment Type
              </label>
              <select
                value={filterPaymentType}
                onChange={(e) => setFilterPaymentType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Payment Types</option>
                <option value="Medicaid">Medicaid</option>
                <option value="Private Pay">Private Pay</option>
                <option value="Medicare">Medicare</option>
                <option value="Mixed">Mixed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredProviders.length}</span> provider(s)
          </p>
        </div>

        {/* Provider Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProviders.map((provider) => (
            <div
              key={provider.id}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {provider.businessName}
                  </h3>
                  <p className="text-sm text-gray-600">{provider.areaCity}</p>
                </div>
                {provider.rating && (
                  <div className="text-right">
                    <div className="text-2xl font-bold text-yellow-600">
                      {provider.rating}
                    </div>
                    <div className="text-xs text-gray-500">
                      {provider.reviews} reviews
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-3 mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Availability</p>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        provider.availability.acceptingNewResidents && provider.availability.availableBeds > 0
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {provider.availability.availableBeds} bed(s) available
                    </span>
                    {provider.availability.waitlistLength > 0 && (
                      <span className="text-xs text-gray-600">
                        Waitlist: {provider.availability.waitlistLength}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Accepts Care Levels</p>
                  <div className="flex flex-wrap gap-1">
                    {provider.acceptedCareLevels.map((level) => (
                      <span
                        key={level}
                        className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium"
                      >
                        {level}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Payment Types</p>
                  <div className="flex flex-wrap gap-1">
                    {provider.acceptedPaymentTypes.map((type) => (
                      <span
                        key={type}
                        className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs font-medium"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Specialties</p>
                  <div className="flex flex-wrap gap-1">
                    {provider.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t pt-4 mt-4">
                <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                  <div>
                    <span className="text-gray-600">Response Time:</span>
                    <span className="font-semibold ml-1 text-gray-900">
                      {provider.responseTime}h
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Avg. Placement:</span>
                    <span className="font-semibold ml-1 text-gray-900">
                      {provider.averagePlacementTime} days
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm">
                    View Details
                  </button>
                  <button className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-colors text-sm">
                    Contact
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProviders.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl shadow-lg">
            <p className="text-gray-600 text-lg">No providers found matching your criteria.</p>
            <p className="text-gray-500 text-sm mt-2">Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

