import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, category, subject, message } = body;

    // Validate required fields
    if (!name || !email || !category || !subject || !message) {
      return NextResponse.json(
        { success: false, error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Validate category
    const validCategories = ['sales', 'tech', 'billing'];
    if (!validCategories.includes(category)) {
      return NextResponse.json(
        { success: false, error: 'Invalid category' },
        { status: 400 }
      );
    }

    // Route query based on category
    let routeTo = '';
    let responseTime = '';
    
    switch (category) {
      case 'sales':
        routeTo = 'Sales Team';
        responseTime = '24 hours';
        break;
      case 'tech':
        routeTo = 'Technical Support Team';
        responseTime = '4 hours';
        break;
      case 'billing':
        routeTo = 'Skillinum Falcon LLP Accounts Team';
        responseTime = '48-72 hours';
        break;
    }

    // In production, this would:
    // 1. Save to database
    // 2. Send email to appropriate team
    // 3. Send confirmation email to user

    const contactSubmission = {
      id: `contact_${Date.now()}`,
      name,
      email,
      category,
      subject,
      message,
      routedTo: routeTo,
      expectedResponseTime: responseTime,
      submittedAt: new Date().toISOString()
    };

    console.log('Contact form submission:', contactSubmission);

    return NextResponse.json({
      success: true,
      message: `Your query has been routed to ${routeTo}`,
      expectedResponse: responseTime,
      ticketId: contactSubmission.id
    });

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process contact form' },
      { status: 500 }
    );
  }
}
