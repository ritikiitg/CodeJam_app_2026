import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const { phone } = await req.json();
  console.log(`📱 OTP for ${phone}: 123456 (mock — any 6 digits will work)`);
  return NextResponse.json({ success: true, message: 'OTP sent successfully' });
}
