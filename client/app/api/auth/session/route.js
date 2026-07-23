import { NextResponse } from 'next/server';
import { getAdminUsername } from '@/lib/auth-server';

export async function GET() {
  try {
    const username = await getAdminUsername();

    if (!username) {
      return NextResponse.json({ authenticated: false }, { status: 200 });
    }

    return NextResponse.json({
      authenticated: true,
      username
    });
  } catch (error) {
    console.error('Session check error:', error);
    return NextResponse.json({ authenticated: false, error: 'Server error check session' }, { status: 500 });
  }
}
