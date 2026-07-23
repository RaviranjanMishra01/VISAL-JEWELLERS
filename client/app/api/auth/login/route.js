import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import crypto from 'crypto';
import { getAdmins } from '@/lib/db-server';
import { signSession } from '@/lib/auth-server';

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required' },
        { status: 400 }
      );
    }

    const admins = await getAdmins();
    const admin = admins.find(a => a.username.toLowerCase() === username.toLowerCase());

    if (!admin) {
      return NextResponse.json(
        { error: 'Invalid username or password' },
        { status: 401 }
      );
    }

    const inputHash = crypto.createHash('sha256').update(password).digest('hex');

    if (inputHash !== admin.passwordHash) {
      return NextResponse.json(
        { error: 'Invalid username or password' },
        { status: 401 }
      );
    }

    // Set cookie
    const cookieStore = await cookies();
    cookieStore.set('admin_session', signSession(admin.username), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24, // 1 day
      path: '/'
    });

    return NextResponse.json({ success: true, username: admin.username });
  } catch (error) {
    console.error('Login API error:', error);
    return NextResponse.json({ error: 'Server error during login' }, { status: 500 });
  }
}
