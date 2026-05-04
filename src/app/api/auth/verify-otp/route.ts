import { NextResponse } from 'next/server';
import { signToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const { phone, otp } = await req.json();

  // Mock verification — accept any 6-digit OTP
  if (!otp || otp.length !== 6) {
    return NextResponse.json({ success: false, message: 'Invalid OTP' }, { status: 400 });
  }

  // Try database first, fallback to demo mode
  try {
    const prisma = (await import('@/lib/prisma')).default;
    let user = await prisma.user.findUnique({ where: { phone } });
    if (!user) {
      user = await prisma.user.create({
        data: { phone, name: 'ChamatkarApp User' },
      });
      await prisma.wallet.create({
        data: { userId: user.id, balance: 100000 },
      });
    }

    const token = signToken({ userId: user.id, phone: user.phone, role: user.role });
    return NextResponse.json({
      success: true,
      token,
      user: {
        id: user.id,
        phone: user.phone,
        name: user.name,
        email: user.email,
        role: user.role,
        aadhaarVerified: user.aadhaarVerified,
        elderlyMode: user.elderlyMode,
      },
    });
  } catch {
    // Demo mode — no database available (Vercel deployment)
    const demoUser = {
      id: 'demo-user-001',
      phone,
      name: 'Arjun Sharma',
      email: 'arjun@example.com',
      role: 'user',
      aadhaarVerified: true,
      elderlyMode: false,
    };
    const token = signToken({ userId: demoUser.id, phone: demoUser.phone, role: demoUser.role });
    return NextResponse.json({ success: true, token, user: demoUser });
  }
}
