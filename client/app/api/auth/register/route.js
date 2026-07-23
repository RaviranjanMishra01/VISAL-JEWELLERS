import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { getAdmins, saveAdmins } from '@/lib/db-server';

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required' },
        { status: 400 }
      );
    }

    if (username.length < 3 || password.length < 6) {
      return NextResponse.json(
        { error: 'Username must be at least 3 chars and password at least 6 chars' },
        { status: 400 }
      );
    }

    const admins = await getAdmins();
    const exists = admins.some(a => a.username.toLowerCase() === username.toLowerCase());

    if (exists) {
      return NextResponse.json(
        { error: 'Admin username already registered' },
        { status: 400 }
      );
    }

    const passwordHash = crypto.createHash('sha256').update(password).digest('hex');

    const newAdmin = {
      username,
      passwordHash,
      createdAt: new Date().toISOString()
    };

    admins.push(newAdmin);
    await saveAdmins(admins);

    return NextResponse.json({ success: true, message: 'Admin registered successfully' });
  } catch (error) {
    console.error('Registration API error:', error);
    return NextResponse.json({ error: 'Server error during registration' }, { status: 500 });
  }
}
