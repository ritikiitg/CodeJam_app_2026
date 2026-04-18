import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { signToken } from '@/lib/auth';

export async function POST(req: Request) {
  const { phone, otp } = await req.json();

  // Mock verification — accept any 6-digit OTP
  if (!otp || otp.length !== 6) {
    return NextResponse.json({ success: false, message: 'Invalid OTP' }, { status: 400 });
  }

  // Find or create user
  let user = await prisma.user.findUnique({ where: { phone } });
  if (!user) {
    user = await prisma.user.create({
      data: { phone, name: 'ChamatkarApp User' },
    });
    // Create wallet for new user
    await prisma.wallet.create({
      data: { userId: user.id, balance: 100000 }, // ₹1,000 welcome bonus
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
}
