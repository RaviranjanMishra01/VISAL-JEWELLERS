import { cookies } from 'next/headers';
import crypto from 'crypto';

const SECRET = process.env.SESSION_SECRET || 'fallback-secret-hash-visal-jewellers-production';

export function signSession(username) {
  const signature = crypto.createHmac('sha256', SECRET).update(username).digest('hex');
  return `${username}.${signature}`;
}

export function verifySession(cookieValue) {
  if (!cookieValue) return null;
  
  const parts = cookieValue.split('.');
  if (parts.length !== 2) return null;
  
  const [username, signature] = parts;
  const expectedSignature = crypto.createHmac('sha256', SECRET).update(username).digest('hex');
  
  if (signature === expectedSignature) {
    return username;
  }
  
  return null;
}

export async function isAdmin() {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get('admin_session');
    if (!session || !session.value) return false;
    
    return verifySession(session.value) !== null;
  } catch (e) {
    return false;
  }
}

export async function getAdminUsername() {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get('admin_session');
    if (!session || !session.value) return null;
    
    return verifySession(session.value);
  } catch (e) {
    return null;
  }
}
