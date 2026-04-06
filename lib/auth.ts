import { readData } from './json-db';
import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'nguyen-trai-school-secret-key-2026'
);

export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}

export async function createToken(adminId: string): Promise<string> {
  return await new SignJWT({ sub: adminId })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(JWT_SECRET);
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload;
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
}

export async function loginAdmin(email: string, password: string) {
  const admins = readData<any>('admin_users.json');
  // Support both email, username, and full_name lookup for convenience
  const admin = admins.find((a: any) => 
    a.email === email || a.username === email || a.full_name === email
  );

  if (!admin) {
    throw new Error('Email hoặc mật khẩu không chính xác');
  }

  const passwordMatch = await verifyPassword(password, admin.password_hash);
  if (!passwordMatch) {
    throw new Error('Email hoặc mật khẩu không chính xác');
  }

  if (!admin.is_active) {
    throw new Error('Tài khoản này đã bị vô hiệu hóa');
  }

  return {
    id: admin.id,
    email: admin.email,
    fullName: admin.full_name,
    role: admin.role,
    schoolId: admin.school_id,
  };
}

export async function getAdminFromToken(token: string) {
  try {
    const payload = await verifyToken(token);
    return payload;
  } catch {
    return null;
  }
}
