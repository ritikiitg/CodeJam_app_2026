import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding ChamatkarApp database...');

  // Create demo user
  const user = await prisma.user.upsert({
    where: { phone: '+919876543210' },
    update: {},
    create: {
      phone: '+919876543210',
      name: 'Arjun Sharma',
      email: 'arjun@example.com',
      role: 'user',
      aadhaarVerified: true,
      language: 'en',
    },
  });

  // Create wallet
  await prisma.wallet.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      balance: 250000,
      transactions: {
        create: [
          { type: 'credit', amount: 500000, description: 'Added via UPI', balanceAfter: 500000 },
          { type: 'debit', amount: 150000, description: 'Ride to Koramangala', balanceAfter: 350000 },
          { type: 'debit', amount: 100000, description: 'Home Cleaning', balanceAfter: 250000 },
        ],
      },
    },
  });

  // Create addresses
  await prisma.address.createMany({
    data: [
      { userId: user.id, label: 'Home', line1: '42, Indiranagar', line2: '12th Main Road', city: 'Bangalore', state: 'Karnataka', pincode: '560038', lat: 12.9716, lng: 77.6413, isDefault: true },
      { userId: user.id, label: 'Work', line1: 'WeWork Galaxy', line2: 'Residency Road', city: 'Bangalore', state: 'Karnataka', pincode: '560025', lat: 12.9698, lng: 77.6000, isDefault: false },
    ],
  });

  // Provider users
  const pu = await Promise.all([
    prisma.user.upsert({ where: { phone: '+919001000001' }, update: {}, create: { phone: '+919001000001', name: 'Rajesh Kumar', role: 'provider_individual' } }),
    prisma.user.upsert({ where: { phone: '+919001000002' }, update: {}, create: { phone: '+919001000002', name: 'Dr. Priya Menon', role: 'provider_individual' } }),
    prisma.user.upsert({ where: { phone: '+919001000003' }, update: {}, create: { phone: '+919001000003', name: 'Suresh Plumbing', role: 'provider_org' } }),
    prisma.user.upsert({ where: { phone: '+919001000004' }, update: {}, create: { phone: '+919001000004', name: 'Anita Drivers', role: 'provider_individual' } }),
    prisma.user.upsert({ where: { phone: '+919001000005' }, update: {}, create: { phone: '+919001000005', name: 'Dr. Vikram Patel', role: 'provider_individual' } }),
    prisma.user.upsert({ where: { phone: '+919001000006' }, update: {}, create: { phone: '+919001000006', name: 'CleanPro Services', role: 'provider_org' } }),
    prisma.user.upsert({ where: { phone: '+919001000007' }, update: {}, create: { phone: '+919001000007', name: 'Mohammed Electricals', role: 'provider_individual' } }),
    prisma.user.upsert({ where: { phone: '+919001000008' }, update: {}, create: { phone: '+919001000008', name: 'Dr. Sneha Rao', role: 'provider_individual' } }),
  ]);

  const p = await Promise.all([
    prisma.provider.upsert({ where: { userId: pu[0].id }, update: {}, create: { userId: pu[0].id, category: 'rides', subcategory: 'driver', businessName: 'Rajesh Rides', description: '5+ years experience. Clean car, AC available.', rating: 4.7, totalReviews: 234, trustScore: 92, verified: true, lat: 12.97, lng: 77.64 } }),
    prisma.provider.upsert({ where: { userId: pu[1].id }, update: {}, create: { userId: pu[1].id, category: 'healthcare', subcategory: 'general_physician', businessName: 'Dr. Priya Menon Clinic', description: 'MBBS, MD. 12 years experience. Apollo trained.', rating: 4.9, totalReviews: 567, trustScore: 98, verified: true, lat: 12.975, lng: 77.635 } }),
    prisma.provider.upsert({ where: { userId: pu[2].id }, update: {}, create: { userId: pu[2].id, category: 'home_services', subcategory: 'plumber', businessName: 'Suresh Plumbing Works', description: 'All plumbing. Emergency 24/7.', rating: 4.5, totalReviews: 189, trustScore: 88, verified: true, lat: 12.968, lng: 77.645 } }),
    prisma.provider.upsert({ where: { userId: pu[3].id }, update: {}, create: { userId: pu[3].id, category: 'rides', subcategory: 'driver', businessName: 'Anita Premium Rides', description: 'Female driver. 8 years exp. Premium vehicles.', rating: 4.8, totalReviews: 312, trustScore: 95, verified: true, lat: 12.972, lng: 77.638 } }),
    prisma.provider.upsert({ where: { userId: pu[4].id }, update: {}, create: { userId: pu[4].id, category: 'healthcare', subcategory: 'dentist', businessName: 'Patel Dental Care', description: 'BDS, MDS. Modern equipment. Pain-free.', rating: 4.6, totalReviews: 423, trustScore: 91, verified: true, lat: 12.974, lng: 77.642 } }),
    prisma.provider.upsert({ where: { userId: pu[5].id }, update: {}, create: { userId: pu[5].id, category: 'home_services', subcategory: 'cleaning', businessName: 'CleanPro Services', description: 'Professional cleaning. Eco-friendly.', rating: 4.4, totalReviews: 678, trustScore: 86, verified: true, lat: 12.969, lng: 77.643 } }),
    prisma.provider.upsert({ where: { userId: pu[6].id }, update: {}, create: { userId: pu[6].id, category: 'home_services', subcategory: 'electrician', businessName: 'Mohammed Electricals', description: 'Licensed electrician. 15 years exp.', rating: 4.7, totalReviews: 345, trustScore: 93, verified: true, lat: 12.971, lng: 77.639 } }),
    prisma.provider.upsert({ where: { userId: pu[7].id }, update: {}, create: { userId: pu[7].id, category: 'healthcare', subcategory: 'dermatologist', businessName: 'Dr. Sneha Skin Care', description: 'MBBS, MD Dermatology. Skin & hair.', rating: 4.8, totalReviews: 298, trustScore: 96, verified: true, lat: 12.976, lng: 77.637 } }),
  ]);

  // Services
  await prisma.service.createMany({
    data: [
      { name: 'Auto Rickshaw', description: 'Quick and affordable', category: 'rides', subcategory: 'auto', basePrice: 3000, duration: 15, iconName: 'Bike', providerId: p[0].id },
      { name: 'Mini', description: 'Compact car for city', category: 'rides', subcategory: 'mini', basePrice: 7000, duration: 20, iconName: 'Car', providerId: p[0].id },
      { name: 'Sedan', description: 'Comfortable sedan', category: 'rides', subcategory: 'sedan', basePrice: 12000, duration: 25, iconName: 'Car', providerId: p[3].id },
      { name: 'SUV', description: 'Premium SUV for families', category: 'rides', subcategory: 'suv', basePrice: 18000, duration: 25, iconName: 'Car', providerId: p[3].id },
      { name: 'General Consultation', description: 'In-clinic doctor visit', category: 'healthcare', subcategory: 'consultation', basePrice: 50000, duration: 30, iconName: 'Stethoscope', providerId: p[1].id },
      { name: 'Teleconsultation', description: 'Online video consultation', category: 'healthcare', subcategory: 'teleconsult', basePrice: 30000, duration: 20, iconName: 'Video', providerId: p[1].id },
      { name: 'Dental Checkup', description: 'Complete dental exam', category: 'healthcare', subcategory: 'dental', basePrice: 80000, duration: 45, iconName: 'Smile', providerId: p[4].id },
      { name: 'Skin Consultation', description: 'Dermatology consultation', category: 'healthcare', subcategory: 'dermatology', basePrice: 70000, duration: 30, iconName: 'Heart', providerId: p[7].id },
      { name: 'Lab Tests - Basic', description: 'CBC, blood sugar, thyroid', category: 'healthcare', subcategory: 'lab', basePrice: 120000, duration: 60, iconName: 'TestTube' },
      { name: 'Home Deep Cleaning', description: '2BHK full deep clean', category: 'home_services', subcategory: 'cleaning', basePrice: 150000, duration: 180, iconName: 'Sparkles', providerId: p[5].id },
      { name: 'Plumbing Repair', description: 'Pipe, tap & fitting', category: 'home_services', subcategory: 'plumbing', basePrice: 35000, duration: 60, iconName: 'Wrench', providerId: p[2].id },
      { name: 'Electrical Repair', description: 'Wiring, switch & appliance', category: 'home_services', subcategory: 'electrical', basePrice: 40000, duration: 60, iconName: 'Zap', providerId: p[6].id },
      { name: 'AC Service', description: 'Split/Window AC service', category: 'home_services', subcategory: 'ac_repair', basePrice: 60000, duration: 90, iconName: 'Wind' },
      { name: 'Pest Control', description: 'Full home pest control', category: 'home_services', subcategory: 'pest_control', basePrice: 100000, duration: 120, iconName: 'Bug' },
      { name: 'House Painting', description: 'Per room interior painting', category: 'home_services', subcategory: 'painting', basePrice: 250000, duration: 480, iconName: 'Paintbrush' },
    ],
  });

  // Sample bookings
  const services = await prisma.service.findMany();
  const sedan = services.find(s => s.subcategory === 'sedan');
  const cleaning = services.find(s => s.subcategory === 'cleaning');
  const consult = services.find(s => s.subcategory === 'consultation');

  if (sedan) await prisma.booking.create({ data: { userId: user.id, serviceId: sedan.id, providerId: p[3].id, status: 'completed', category: 'rides', pickupAddress: '42, Indiranagar', dropAddress: 'WeWork Galaxy', estimatedPrice: 15000, finalPrice: 14500, scheduledAt: new Date(Date.now() - 86400000 * 2), completedAt: new Date(Date.now() - 86400000 * 2 + 1800000) } });
  if (cleaning) await prisma.booking.create({ data: { userId: user.id, serviceId: cleaning.id, providerId: p[5].id, status: 'confirmed', category: 'home_services', pickupAddress: '42, Indiranagar', estimatedPrice: 150000, scheduledAt: new Date(Date.now() + 86400000) } });
  if (consult) await prisma.booking.create({ data: { userId: user.id, serviceId: consult.id, providerId: p[1].id, status: 'confirmed', category: 'healthcare', pickupAddress: 'Dr. Priya Clinic, Koramangala', estimatedPrice: 50000, scheduledAt: new Date(Date.now() + 86400000 * 3) } });

  console.log('✅ Seed complete!');
  console.log(`  Users: ${await prisma.user.count()} | Providers: ${await prisma.provider.count()} | Services: ${await prisma.service.count()} | Bookings: ${await prisma.booking.count()}`);
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
