import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json(
    { error: 'Kaggle profile not configured' },
    { status: 404 }
  );
}
