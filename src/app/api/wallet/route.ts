import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get('userId');
  if (!userId) return NextResponse.json({ error: 'userId required' }, { status: 400 });

  const wallet = await prisma.wallet.findUnique({
    where: { userId },
    include: { transactions: { orderBy: { createdAt: 'desc' }, take: 20 } },
  });

  return NextResponse.json({ wallet });
}

export async function POST(req: Request) {
  const { userId, amount, type, description } = await req.json();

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
}
