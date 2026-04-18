import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category');

  const where: Record<string, unknown> = { active: true };
  if (category) where.category = category;

  const services = await prisma.service.findMany({
    where,
    include: { provider: { include: { user: { select: { name: true } } } } },
    orderBy: { basePrice: 'asc' },
  });

  return NextResponse.json({ services });
}

export async function POST(req: Request) {
  const body = await req.json();
  const { userId, serviceId, providerId, category, scheduledAt, pickupAddress, dropAddress, estimatedPrice, notes } = body;

  const booking = await prisma.booking.create({
    data: {
      userId,
      serviceId,
      providerId,
      category,
      status: 'confirmed',
      scheduledAt: scheduledAt ? new Date(scheduledAt) : new Date(),
      pickupAddress,
      dropAddress,
      estimatedPrice,
      notes,
    },
    include: {
      service: true,
      provider: { include: { user: { select: { name: true } } } },
    },
  });

  return NextResponse.json({ success: true, booking });
}
