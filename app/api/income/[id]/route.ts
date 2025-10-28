import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth/jwt';
import { incomeStore } from '@/lib/stores/incomeStore';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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
    
    const income = incomeStore.getIncomeById(params.id);
    
    if (!income) {
      return NextResponse.json(
        { error: 'Income not found' },
        { status: 404 }
      );
    }
    
    // Check if the income belongs to the user
    if (income.userId !== payload.userId) {
      return NextResponse.json(
        { error: 'Unauthorized access' },
        { status: 403 }
      );
    }
    
    return NextResponse.json({ income }, { status: 200 });
    
  } catch (error) {
    console.error('Get income error:', error);
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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
    
    const income = incomeStore.getIncomeById(params.id);
    
    if (!income) {
      return NextResponse.json(
        { error: 'Income not found' },
        { status: 404 }
      );
    }
    
    // Check if the income belongs to the user
    if (income.userId !== payload.userId) {
      return NextResponse.json(
        { error: 'Unauthorized access' },
        { status: 403 }
      );
    }
    
    const body = await request.json();
    
    // Update income
    const updatedIncome = incomeStore.updateIncome(params.id, body);
    
    if (!updatedIncome) {
      return NextResponse.json(
        { error: 'Failed to update income' },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { 
        income: updatedIncome, 
        message: 'Income updated successfully' 
      },
      { status: 200 }
    );
    
  } catch (error) {
    console.error('Update income error:', error);
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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
    
    const income = incomeStore.getIncomeById(params.id);
    
    if (!income) {
      return NextResponse.json(
        { error: 'Income not found' },
        { status: 404 }
      );
    }
    
    // Check if the income belongs to the user
    if (income.userId !== payload.userId) {
      return NextResponse.json(
        { error: 'Unauthorized access' },
        { status: 403 }
      );
    }
    
    // Delete income
    const deleted = incomeStore.deleteIncome(params.id);
    
    if (!deleted) {
      return NextResponse.json(
        { error: 'Failed to delete income' },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { message: 'Income deleted successfully' },
      { status: 200 }
    );
    
  } catch (error) {
    console.error('Delete income error:', error);
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}