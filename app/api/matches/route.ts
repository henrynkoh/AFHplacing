import { NextRequest, NextResponse } from 'next/server';
import { ResidentMatch } from '@/types/resident';
import { findMatches } from '@/lib/matching';
import { sampleResidents, sampleProviders } from '@/lib/data';

// In production, this would connect to a database
let matches: ResidentMatch[] = [];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const residentId = searchParams.get('residentId');
  const providerId = searchParams.get('providerId');
  const status = searchParams.get('status');

  let filteredMatches = [...matches];

  if (residentId) {
    filteredMatches = filteredMatches.filter(m => m.residentId === residentId);
  }

  if (providerId) {
    filteredMatches = filteredMatches.filter(m => m.providerId === providerId);
  }

  if (status) {
    filteredMatches = filteredMatches.filter(m => m.status === status);
  }

  return NextResponse.json({
    matches: filteredMatches,
    total: filteredMatches.length,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { residentId } = body;

    if (!residentId) {
      return NextResponse.json(
        { error: 'residentId is required' },
        { status: 400 }
      );
    }

    // Find resident and generate matches
    // In production, this would query a database
    const resident = sampleResidents.find(r => r.id === residentId);
    if (!resident) {
      return NextResponse.json(
        { error: 'Resident not found' },
        { status: 404 }
      );
    }

    const newMatches = findMatches(resident, sampleProviders);
    
    // Store matches
    matches.push(...newMatches);

    return NextResponse.json({
      matches: newMatches,
      total: newMatches.length,
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to generate matches' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { matchId, status, notes } = body;

    if (!matchId) {
      return NextResponse.json(
        { error: 'matchId is required' },
        { status: 400 }
      );
    }

    // Update match status
    const matchIndex = matches.findIndex(m => m.id === matchId);
    if (matchIndex === -1) {
      return NextResponse.json(
        { error: 'Match not found' },
        { status: 404 }
      );
    }

    matches[matchIndex] = {
      ...matches[matchIndex],
      status: status || matches[matchIndex].status,
      notes: notes !== undefined ? notes : matches[matchIndex].notes,
      reviewedAt: new Date().toISOString(),
    };

    return NextResponse.json({ match: matches[matchIndex] });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update match' },
      { status: 500 }
    );
  }
}

