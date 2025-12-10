import { NextRequest, NextResponse } from 'next/server';
import { Resident } from '@/types/resident';
import { sampleResidents } from '@/lib/data';

// In production, this would connect to a database
let residents: Resident[] = [...sampleResidents];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const status = searchParams.get('status');
  const priority = searchParams.get('priority');
  const caseManagerId = searchParams.get('caseManagerId');

  let filteredResidents = [...residents];

  if (status) {
    filteredResidents = filteredResidents.filter(r => r.status === status);
  }

  if (priority) {
    filteredResidents = filteredResidents.filter(r => r.priority === priority);
  }

  if (caseManagerId) {
    filteredResidents = filteredResidents.filter(r => r.caseManagerId === caseManagerId);
  }

  return NextResponse.json({
    residents: filteredResidents,
    total: filteredResidents.length,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Calculate age from date of birth
    const dob = new Date(body.dateOfBirth);
    const today = new Date();
    const age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    const adjustedAge = monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate()) 
      ? age - 1 
      : age;

    const newResident: Resident = {
      id: `res-${Date.now()}`,
      firstName: body.firstName,
      lastName: body.lastName,
      dateOfBirth: body.dateOfBirth,
      age: adjustedAge,
      gender: body.gender,
      currentLocation: body.currentLocation,
      facilityName: body.facilityName,
      admissionDate: body.admissionDate,
      dischargeDate: body.dischargeDate,
      medicalConditions: body.medicalConditions || [],
      careLevel: body.careLevel,
      mobilityLevel: body.mobilityLevel,
      paymentType: body.paymentType,
      specialNeeds: body.specialNeeds || [],
      behavioralNeeds: body.behavioralNeeds,
      dietaryRestrictions: body.dietaryRestrictions,
      medications: body.medications,
      caseManagerId: body.caseManagerId || 'cm-1',
      caseManagerName: body.caseManagerName || 'Default Case Manager',
      hospitalId: body.hospitalId,
      hospitalName: body.hospitalName,
      status: body.status || 'Pending Placement',
      priority: body.priority || 'Medium',
      notes: body.notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    residents.push(newResident);

    return NextResponse.json({ resident: newResident }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create resident' },
      { status: 500 }
    );
  }
}

