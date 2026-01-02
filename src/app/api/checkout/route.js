import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { customer, items, agreeTerms, agreeRefund } = body;

    // Validate consent
    if (!agreeTerms || !agreeRefund) {
      return NextResponse.json(
        { success: false, error: 'You must agree to Terms and Refund Policy' },
        { status: 400 }
      );
    }

    // Validate customer info
    if (!customer?.name || !customer?.email) {
      return NextResponse.json(
        { success: false, error: 'Customer name and email are required' },
        { status: 400 }
      );
    }

    // Validate items
    if (!items || items.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Cart is empty' },
        { status: 400 }
      );
    }

    // Calculate total
    const total = items.reduce((sum, item) => sum + item.price, 0);

    // Create order record
    const order = {
      id: `order_${Date.now()}`,
      customer: {
        name: customer.name,
        email: customer.email,
        phone: customer.phone || null
      },
      items: items.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price
      })),
      total,
      currency: 'INR',
      status: 'completed',
      consent: {
        terms: agreeTerms,
        refundPolicy: agreeRefund,
        timestamp: new Date().toISOString()
      },
      createdAt: new Date().toISOString()
    };

    // IMPORTANT: Log timestamp for "Sent" status
    // This is crucial for the refund policy - products are non-refundable once sent
    const emailLog = {
      orderId: order.id,
      recipientEmail: customer.email,
      products: items.map(item => item.name),
      sentAt: new Date().toISOString(),
      status: 'sent'
    };

    console.log('=== ORDER PROCESSED ===');
    console.log('Order:', order);
    console.log('Email Log (Sent Status):', emailLog);
    console.log('========================');

    // In production, this would:
    // 1. Process payment via Razorpay/Stripe
    // 2. Save order to database with Skillinum Falcon LLP as merchant
    // 3. Save email log with timestamp to database
    // 4. Trigger automated email with product access links
    // 5. Update CRM with student purchase record

    return NextResponse.json({
      success: true,
      orderId: order.id,
      message: 'Order completed successfully',
      emailSent: true,
      sentTimestamp: emailLog.sentAt,
      // Note: This timestamp marks the "Sent" status - products are now non-refundable
      refundEligible: false
    });

  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process checkout' },
      { status: 500 }
    );
  }
}
