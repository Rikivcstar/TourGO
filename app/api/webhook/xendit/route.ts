import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const payload = await request.json();

    // Verify webhook (Optional but recommended in production using XENDIT_WEBHOOK_TOKEN)

    if (payload.status === 'PAID') {
      const externalId = payload.external_id; // Mapping to booking ID

      await prisma.booking.update({
        where: { id: externalId },
        data: { status: 'PAID' }
      });

      console.log(`Booking ${externalId} has been successfully paid on Xendit.`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Failed to process webhook' }, { status: 500 });
  }
}
