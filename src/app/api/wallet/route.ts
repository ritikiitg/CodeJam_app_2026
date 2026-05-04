import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const mockTransactions = [
  { id: 't1', type: 'credit', amount: 500000, description: 'Added via UPI', balanceAfter: 500000, createdAt: new Date(Date.now() - 86400000 * 7).toISOString() },
  { id: 't2', type: 'debit', amount: 150000, description: 'Ride to Koramangala', balanceAfter: 350000, createdAt: new Date(Date.now() - 86400000 * 5).toISOString() },
  { id: 't3', type: 'debit', amount: 100000, description: 'Home Cleaning', balanceAfter: 250000, createdAt: new Date(Date.now() - 86400000 * 2).toISOString() },
];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get('userId');
  if (!userId) return NextResponse.json({ error: 'userId required' }, { status: 400 });

  try {
    const prisma = (await import('@/lib/prisma')).default;
    const wallet = await prisma.wallet.findUnique({
      where: { userId },
      include: { transactions: { orderBy: { createdAt: 'desc' }, take: 20 } },
    });
    return NextResponse.json({ wallet });
  } catch {
    return NextResponse.json({
      wallet: { id: 'demo-wallet', userId, balance: 250000, transactions: mockTransactions },
    });
  }
}

export async function POST(req: Request) {
  const { userId, amount, type, description } = await req.json();

  try {
    const prisma = (await import('@/lib/prisma')).default;
    const wallet = await prisma.wallet.findUnique({ where: { userId } });
    if (!wallet) return NextResponse.json({ error: 'Wallet not found' }, { status: 404 });

    const newBalance = type === 'credit' ? wallet.balance + amount : wallet.balance - amount;
    if (newBalance < 0) return NextResponse.json({ error: 'Insufficient balance' }, { status: 400 });

    const updated = await prisma.wallet.update({
      where: { userId },
      data: {
        balance: newBalance,
        transactions: {
          create: { type, amount, description, balanceAfter: newBalance },
        },
      },
      include: { transactions: { orderBy: { createdAt: 'desc' }, take: 20 } },
    });
    return NextResponse.json({ success: true, wallet: updated });
  } catch {
    const newBalance = type === 'credit' ? 250000 + amount : 250000 - amount;
    return NextResponse.json({
      success: true,
      wallet: {
        id: 'demo-wallet', userId, balance: newBalance,
        transactions: [{ id: 'new', type, amount, description, balanceAfter: newBalance, createdAt: new Date().toISOString() }, ...mockTransactions],
      },
    });
  }
}
