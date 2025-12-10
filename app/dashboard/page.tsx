"use client";

import { useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const [userRole, setUserRole] = useState<'Case Manager' | 'Hospital Manager' | 'Provider'>('Case Manager');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Select your role to view your dashboard</p>
        </div>

        {/* Role Selector */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex gap-4">
            {(['Case Manager', 'Hospital Manager', 'Provider'] as const).map((role) => (
              <button
                key={role}
                onClick={() => setUserRole(role)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  userRole === role
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Stats Cards */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {userRole === 'Case Manager' && 'Active Residents'}
                {userRole === 'Hospital Manager' && 'Pending Discharges'}
                {userRole === 'Provider' && 'Available Beds'}
              </h3>
              <div className="text-3xl">📊</div>
            </div>
            <div className="text-4xl font-bold text-blue-600 mb-2">12</div>
            <p className="text-sm text-gray-600">
              {userRole === 'Case Manager' && 'Requiring placement'}
              {userRole === 'Hospital Manager' && 'Needing placement'}
              {userRole === 'Provider' && 'Ready for new residents'}
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Matches Found</h3>
              <div className="text-3xl">🎯</div>
            </div>
            <div className="text-4xl font-bold text-green-600 mb-2">8</div>
            <p className="text-sm text-gray-600">Awaiting review</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Successful Placements</h3>
              <div className="text-3xl">✅</div>
            </div>
            <div className="text-4xl font-bold text-purple-600 mb-2">45</div>
            <p className="text-sm text-gray-600">This month</p>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6 md:col-span-2 lg:col-span-3">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/placement"
                className="bg-blue-600 text-white p-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center"
              >
                Find Matches
              </Link>
              <Link
                href="/residents/new"
                className="bg-green-600 text-white p-4 rounded-lg font-semibold hover:bg-green-700 transition-colors text-center"
              >
                Add New Resident
              </Link>
              <Link
                href="/providers"
                className="bg-purple-600 text-white p-4 rounded-lg font-semibold hover:bg-purple-700 transition-colors text-center"
              >
                Browse Providers
              </Link>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-lg p-6 md:col-span-2 lg:col-span-3">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">
                      New match found for John Smith
                    </p>
                    <p className="text-sm text-gray-600">2 hours ago</p>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                    New
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

