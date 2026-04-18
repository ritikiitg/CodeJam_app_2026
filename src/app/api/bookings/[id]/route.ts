import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const booking = await prisma.booking.findUnique({
    where: { id },
    include: {
      service: true,
      provider: { include: { user: { select: { name: true, phone: true } } } },
      payment: true,
      review: true,
    },
  });

  if (!booking) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ booking });
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();

  const booking = await prisma.booking.update({
    where: { id },
    data: {
      status: body.status,
      cancelReason: body.cancelReason,
      cancelledAt: body.status === 'cancelled' ? new Date() : undefined,
      completedAt: body.status === 'completed' ? new Date() : undefined,
      finalPrice: body.finalPrice,
    },
  });

  return NextResponse.json({ success: true, booking });
}
