import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const mockServices = [
  { id: 's1', name: 'Auto Rickshaw', description: 'Quick and affordable', category: 'rides', subcategory: 'auto', basePrice: 3000, duration: 15, iconName: 'Bike', active: true },
  { id: 's2', name: 'Mini', description: 'Compact car for city', category: 'rides', subcategory: 'mini', basePrice: 7000, duration: 20, iconName: 'Car', active: true },
  { id: 's3', name: 'Sedan', description: 'Comfortable sedan', category: 'rides', subcategory: 'sedan', basePrice: 12000, duration: 25, iconName: 'Car', active: true },
  { id: 's4', name: 'SUV', description: 'Premium SUV for families', category: 'rides', subcategory: 'suv', basePrice: 18000, duration: 25, iconName: 'Car', active: true },
  { id: 's5', name: 'General Consultation', description: 'In-clinic doctor visit', category: 'healthcare', subcategory: 'consultation', basePrice: 50000, duration: 30, iconName: 'Stethoscope', active: true },
  { id: 's6', name: 'Teleconsultation', description: 'Online video consultation', category: 'healthcare', subcategory: 'teleconsult', basePrice: 30000, duration: 20, iconName: 'Video', active: true },
  { id: 's7', name: 'Home Deep Cleaning', description: '2BHK full deep clean', category: 'home_services', subcategory: 'cleaning', basePrice: 150000, duration: 180, iconName: 'Sparkles', active: true },
  { id: 's8', name: 'Plumbing Repair', description: 'Pipe, tap & fitting', category: 'home_services', subcategory: 'plumbing', basePrice: 35000, duration: 60, iconName: 'Wrench', active: true },
  { id: 's9', name: 'Electrical Repair', description: 'Wiring, switch & appliance', category: 'home_services', subcategory: 'electrical', basePrice: 40000, duration: 60, iconName: 'Zap', active: true },
];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category');

  try {
    const prisma = (await import('@/lib/prisma')).default;
    const where: Record<string, unknown> = { active: true };
    if (category) where.category = category;

    const services = await prisma.service.findMany({
      where,
      include: { provider: { include: { user: { select: { name: true } } } } },
      orderBy: { basePrice: 'asc' },
    });
    return NextResponse.json({ services });
  } catch {
    const filtered = category ? mockServices.filter(s => s.category === category) : mockServices;
    return NextResponse.json({ services: filtered });
  }
}

export async function POST(req: Request) {
  const body = await req.json();

  try {
    const prisma = (await import('@/lib/prisma')).default;
    const booking = await prisma.booking.create({
      data: {
        userId: body.userId,
        serviceId: body.serviceId,
        providerId: body.providerId,
        category: body.category,
        status: 'confirmed',
        scheduledAt: body.scheduledAt ? new Date(body.scheduledAt) : new Date(),
        pickupAddress: body.pickupAddress,
        dropAddress: body.dropAddress,
        estimatedPrice: body.estimatedPrice,
        notes: body.notes,
      },
      include: { service: true, provider: { include: { user: { select: { name: true } } } } },
    });
    return NextResponse.json({ success: true, booking });
  } catch {
    return NextResponse.json({
      success: true,
      booking: { id: 'demo-' + Date.now(), ...body, status: 'confirmed', createdAt: new Date().toISOString() },
    });
  }
}
