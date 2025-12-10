# AFH Resident Placement Services

## Overview

This Next.js application provides a comprehensive resident placement platform that systematically matches patients from hospitals, rehab facilities, and other sources with appropriate Adult Family Home (AFH) providers. The platform bridges the gap between healthcare facilities needing to place patients and AFH providers seeking stable resident admissions.

## Key Features

### 1. Resident Placement Matching (`/placement`)
- **Intelligent Matching Algorithm**: Automatically matches residents with providers based on:
  - Care level requirements (Independent, Assisted, Memory Care, Skilled Nursing, Dementia Care)
  - Payment types (Medicaid, Private Pay, Medicare, Mixed)
  - Location proximity
  - Provider availability and waitlist status
  - Specialized care needs
  - Response times

- **Match Scoring**: Each match receives a score (0-100%) with detailed reasoning
- **Priority-Based Placement**: Urgent cases are prioritized in the matching process
- **Real-Time Updates**: See current availability and waitlist information

### 2. Resident Management (`/residents/new`)
- **Comprehensive Intake Form**: Capture all necessary resident information including:
  - Basic demographics (name, age, gender, DOB)
  - Current location and facility information
  - Care requirements (care level, mobility, medical conditions)
  - Payment information
  - Special needs and behavioral requirements
  - Discharge dates and priority levels

- **Automatic Age Calculation**: Age is automatically calculated from date of birth
- **Flexible Data Entry**: Support for multiple medical conditions and special needs

### 3. Provider Directory (`/providers`)
- **Advanced Filtering**: Filter providers by:
  - Care levels accepted
  - Payment types accepted
  - Location
  - Specialties
  - Availability status

- **Detailed Provider Information**: View:
  - Available beds and waitlist length
  - Accepted care levels and payment types
  - Specialties and services offered
  - Response times and average placement duration
  - Ratings and reviews

### 4. Dashboard (`/dashboard`)
- **Role-Based Views**: Different dashboards for:
  - Case Managers: View active residents, matches, and successful placements
  - Hospital Managers: Track pending discharges and placement metrics
  - Providers: Monitor available beds and incoming referrals

- **Quick Actions**: Fast access to common tasks
- **Activity Feed**: Recent matches and placement updates

## User Roles

### Case Managers
- Add new residents requiring placement
- View and manage active resident cases
- Review and accept/reject matches
- Track placement success rates

### Hospital Managers
- Monitor pending discharges
- Track placement metrics
- Coordinate with case managers
- Ensure timely patient transitions

### AFH Providers
- Update availability and bed status
- Receive qualified resident referrals
- Review match details
- Accept or decline placement offers

## API Endpoints

### Residents API (`/api/residents`)
- `GET /api/residents` - List all residents (supports filtering by status, priority, caseManagerId)
- `POST /api/residents` - Create a new resident record

### Matches API (`/api/matches`)
- `GET /api/matches` - List all matches (supports filtering by residentId, providerId, status)
- `POST /api/matches` - Generate matches for a resident
- `PATCH /api/matches` - Update match status (accept/reject)

### Providers API (`/api/providers`)
- `GET /api/providers` - List all providers (existing endpoint)

## Matching Algorithm

The matching algorithm uses weighted scoring across multiple criteria:

1. **Care Level Match (30 points)**: Provider must accept the resident's required care level
2. **Payment Type Match (25 points)**: Provider must accept the resident's payment type
3. **Availability (15 points)**: Current bed availability and waitlist status
4. **Location Proximity (15 points)**: Geographic proximity to resident's current location
5. **Specialties Match (10 points)**: Provider specialties matching resident's medical conditions
6. **Response Time (5 points)**: Provider's average response time

Additional factors:
- **Rating Bonus**: +5 points for highly rated providers (4.5+)
- **Waitlist Penalty**: -10 points for providers with long waitlists (>10)

Matches are sorted by score (highest first) and limited to top 10 results.

## Data Models

### Resident
- Personal information (name, age, gender, DOB)
- Current location and facility details
- Care requirements (care level, mobility, medical conditions)
- Payment information
- Special needs and behavioral requirements
- Case manager assignment
- Status and priority tracking

### Provider
- Business and contact information
- Availability (beds, waitlist, accepting new residents)
- Accepted care levels and payment types
- Specialties and services
- Restrictions and preferences
- Performance metrics (response time, rating)

### Match
- Resident and provider IDs
- Match score and reasoning
- Status (Pending, Accepted, Rejected, Placed)
- Timestamps and notes

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Access the Application**
   - Home: http://localhost:3000
   - Placement Matching: http://localhost:3000/placement
   - Dashboard: http://localhost:3000/dashboard
   - Add Resident: http://localhost:3000/residents/new
   - Providers: http://localhost:3000/providers

## Future Enhancements

- Database integration (currently uses in-memory data)
- User authentication and authorization
- Email notifications for matches
- Advanced reporting and analytics
- Provider onboarding workflow
- Document management
- Integration with hospital systems
- Mobile app support

## Technology Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **API**: Next.js API Routes

## Contributing

This platform is designed to be extensible. Key areas for contribution:
- Enhanced matching algorithms
- Additional filtering options
- Integration with external systems
- Performance optimizations
- Accessibility improvements

