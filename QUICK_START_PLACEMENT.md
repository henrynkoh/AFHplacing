# Quick Start Guide - Resident Placement Services

## Overview

This Next.js application provides a comprehensive platform for matching residents from hospitals, rehab facilities, and other sources with appropriate AFH providers.

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Access the Application
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Key Pages

### Home Page (`/`)
- Overview of the placement services
- Quick access to main features
- Statistics and information

### Placement Matching (`/placement`)
- **Main Feature**: Match residents with providers
- Select a resident from the list
- View automatically generated matches with scores
- Accept matches to proceed with placement

### Add New Resident (`/residents/new`)
- Comprehensive form to add a new resident
- Captures all necessary information for matching
- Automatically calculates age from date of birth
- Supports multiple medical conditions and special needs

### Provider Directory (`/providers`)
- Browse all available AFH providers
- Filter by care level, payment type, location
- View detailed provider information
- Check availability and ratings

### Dashboard (`/dashboard`)
- Role-based dashboard (Case Manager, Hospital Manager, Provider)
- View statistics and metrics
- Quick actions for common tasks
- Recent activity feed

## How to Use

### For Case Managers

1. **Add a Resident**
   - Navigate to "Add Resident" from the navigation or dashboard
   - Fill in all required information
   - Submit the form

2. **Find Matches**
   - Go to Placement Matching page
   - Click on a resident card
   - Review the generated matches with scores
   - Accept matches that are suitable

3. **Track Placements**
   - Use the Dashboard to view active residents
   - Monitor match status
   - Track successful placements

### For Hospital Managers

1. **Monitor Discharges**
   - View pending discharges on the dashboard
   - Track placement metrics

2. **Coordinate Placements**
   - Work with case managers
   - Ensure timely patient transitions

### For Providers

1. **View Referrals**
   - Check dashboard for incoming matches
   - Review resident details
   - Accept or decline based on availability

2. **Update Availability**
   - Keep bed availability current
   - Update waitlist information

## Matching Algorithm

The system automatically matches residents with providers based on:

- **Care Level Compatibility** (30% weight)
- **Payment Type Acceptance** (25% weight)
- **Availability** (15% weight)
- **Location Proximity** (15% weight)
- **Specialty Match** (10% weight)
- **Response Time** (5% weight)

Matches are scored 0-100% and sorted by relevance.

## API Endpoints

- `GET /api/residents` - List residents
- `POST /api/residents` - Create resident
- `GET /api/matches` - List matches
- `POST /api/matches` - Generate matches
- `PATCH /api/matches` - Update match status
- `GET /api/providers` - List providers

## Sample Data

The application includes sample data for testing:
- 2 sample residents
- 2 sample providers
- Pre-configured matches

## Next Steps

1. **Database Integration**: Replace in-memory data with a database
2. **Authentication**: Add user login and role-based access
3. **Notifications**: Email alerts for new matches
4. **Reporting**: Analytics and placement reports
5. **Provider Onboarding**: Self-service provider registration

## Support

For detailed documentation, see `PLACEMENT_SERVICES.md`.

