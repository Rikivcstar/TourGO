import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { packageId, packageName, customerName, customerPhone, guests, checkInDate, checkOutDate, totalPrice, notes } = body;

    // Create Booking record in Prisma
    const booking = await prisma.booking.create({
      data: {
        packageId,
        packageName,
        customerName,
        customerPhone,
        guests,
        checkInDate,
        checkOutDate,
        totalPrice,
        notes,
        status: 'PENDING',
      }
    });

    const serverKey = process.env.MIDTRANS_SERVER_KEY || '';
    const isProduction = process.env.MIDTRANS_IS_PRODUCTION === 'true';

    // Jika server key belum diset, jalankan mode DEMO
    if (!serverKey || serverKey.includes('GANTI_DENGAN')) {
      console.log('[TravelGo] MIDTRANS_SERVER_KEY belum diset. Mode DEMO aktif.');
      
      await prisma.booking.update({
        where: { id: booking.id },
        data: { status: 'PAID' }
      });

      return NextResponse.json({ 
        demo: true,
        redirectUrl: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/payment-success?bookingId=${booking.id}` 
      });
    }

    // Buat Snap Token via Midtrans REST API
    const snapUrl = isProduction
      ? 'https://app.midtrans.com/snap/v1/transactions'
      : 'https://app.sandbox.midtrans.com/snap/v1/transactions';

    const authString = Buffer.from(serverKey + ':').toString('base64');

    const midtransResponse = await fetch(snapUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${authString}`,
      },
      body: JSON.stringify({
        transaction_details: {
          order_id: booking.id,
          gross_amount: totalPrice,
        },
        item_details: [
          {
            id: packageId,
            name: packageName.substring(0, 50),
            price: Math.round(totalPrice / guests),
            quantity: guests,
          }
        ],
        customer_details: {
          first_name: customerName,
          phone: customerPhone,
        },
        callbacks: {
          finish: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/payment-success?bookingId=${booking.id}`,
        }
      }),
    });

    const midtransData = await midtransResponse.json();

    if (!midtransResponse.ok) {
      console.error('Midtrans error:', midtransData);
      return NextResponse.json({ 
        error: 'Midtrans error', 
        detail: midtransData.error_messages?.join(', ') || JSON.stringify(midtransData)
      }, { status: 500 });
    }

    // Update booking with midtrans snap token
    await prisma.booking.update({
      where: { id: booking.id },
      data: {
        xenditInvoiceId: midtransData.token,
        xenditInvoiceUrl: midtransData.redirect_url,
      }
    });

    return NextResponse.json({ 
      token: midtransData.token,
      redirectUrl: midtransData.redirect_url,
      bookingId: booking.id,
    });
  } catch (error: unknown) {
    console.error('Error creating checkout:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: 'Failed to process checkout', detail: message }, { status: 500 });
  }
}
