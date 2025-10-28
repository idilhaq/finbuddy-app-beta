import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth/jwt';
import { incomeStore } from '@/lib/stores/incomeStore';
import { incomeSchema } from '@/lib/validations/income';

export async function POST(request: NextRequest) {
  try {
    // Get token from cookie
    const token = request.cookies.get('auth-token')?.value;
    
    if (!token) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    // Verify token
    const payload = verifyToken(token);
    
    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 }
      );
    }
    
    const body = await request.json();
    
    // Validate request body
    const validatedData = incomeSchema.parse(body);
    
    // Create income data
    const incomeData = {
      source: validatedData.source,
      amount: parseFloat(validatedData.amount),
      currency: validatedData.currency,
      date: validatedData.date.toISOString(),
      description: validatedData.description || '',
      category: validatedData.category,
      isRecurring: validatedData.isRecurring,
      recurringFrequency: validatedData.recurringFrequency,
      preferredEntryDate: validatedData.preferredEntryDate,
      metadata: {
        taxable: validatedData.taxable,
        notes: validatedData.notes,
      },
    };

    // Create income
    const newIncome = incomeStore.createIncome(payload.userId, incomeData);
    
    return NextResponse.json(
      { 
        income: newIncome, 
        message: 'Income created successfully' 
      },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('Create income error:', error);
    
    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Get token from cookie
    const token = request.cookies.get('auth-token')?.value;
    
    if (!token) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    // Verify token
    const payload = verifyToken(token);
    
    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 }
      );
    }
    
    // Get query parameters for filtering
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const currency = searchParams.get('currency');
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');
    
    // Build filters
    const filters: any = {};
    if (category) filters.category = category;
    if (currency) filters.currency = currency;
    if (dateFrom) filters.dateFrom = new Date(dateFrom);
    if (dateTo) filters.dateTo = new Date(dateTo);
    
    // Get user incomes
    const incomes = incomeStore.getUserIncomes(payload.userId, filters);
    
    return NextResponse.json({ incomes }, { status: 200 });
    
  } catch (error) {
    console.error('Get incomes error:', error);
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}