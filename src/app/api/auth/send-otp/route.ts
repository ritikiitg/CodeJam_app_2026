import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { phone } = await req.json();
  // Mock OTP - in production, this would call MSG91
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  console.log(`📱 OTP for ${phone}: ${otp} (mock — any 6 digits will work)`);
  return NextResponse.json({ success: true, message: 'OTP sent successfully' });
}
