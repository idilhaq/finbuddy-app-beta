import { NextRequest, NextResponse } from 'next/server';
import { userStore } from '@/lib/stores/userStore';
import { generateToken } from '@/lib/auth/jwt';
import { registerSchema } from '@/lib/validations/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validatedData = registerSchema.parse(body);
    const { email, password } = validatedData;

    // Create user
    const user = await userStore.createUser(email, password);
    
    // Generate token
    const token = generateToken(user);
    
    // Create response
    const response = NextResponse.json(
      { 
        user: { id: user.id, email: user.email }, 
        message: 'User registered successfully' 
      },
      { status: 201 }
    );
    
    // Set HTTP-only cookie
    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });
    
    return response;
    
  } catch (error) {
    console.error('Registration error:', error);
    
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