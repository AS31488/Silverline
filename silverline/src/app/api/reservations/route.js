import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, date, time, guests, seating, songRequest } = body;

    if (!name || !email || !date || !time || !guests) {
      return NextResponse.json(
        { error: 'Please complete all required reservation fields.' },
        { status: 400 }
      );
    }

    const confirmationCode = `SLV-${Math.floor(100000 + Math.random() * 900000)}`;

    return NextResponse.json({
      confirmed: true,
      confirmationCode,
      reservation: {
        name,
        email,
        date,
        time,
        guests,
        seating: seating || 'The Vinyl Listening Room',
        songRequest: songRequest || 'Sommelier Evening Rotation',
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to process reservation request.' },
      { status: 500 }
    );
  }
}