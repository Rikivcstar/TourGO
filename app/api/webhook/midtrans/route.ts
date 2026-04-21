import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const { order_id, transaction_status, fraud_status } = payload;

    console.log(`[Midtrans Webhook] Order: ${order_id}, Status: ${transaction_status}, Fraud: ${fraud_status}`);

    // Midtrans transaction statuses: capture, settlement, pending, deny, cancel, expire
    if (transaction_status === 'capture' || transaction_status === 'settlement') {
      if (fraud_status === 'accept' || !fraud_status) {
        await prisma.booking.update({
          where: { id: order_id },
          data: { status: 'PAID' }
        });
        console.log(`Booking ${order_id} marked as PAID.`);
      }
    } else if (transaction_status === 'cancel' || transaction_status === 'deny' || transaction_status === 'expire') {
      await prisma.booking.update({
        where: { id: order_id },
        data: { status: 'FAILED' }
      });
      console.log(`Booking ${order_id} marked as FAILED.`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Failed to process webhook' }, { status: 500 });
  }
}
