import { ApiResponse } from '@/types/api';
import { NextResponse } from 'next/server';

export function createSuccessResponse<T>(data: T): NextResponse<ApiResponse<T>> {
  return NextResponse.json({
    success: true,
    data
  });
}

export function createErrorResponse(
  message: string,
  status = 500,
  details?: unknown
): NextResponse<ApiResponse<never>> {
  return NextResponse.json({
    success: false,
    error: {
      message,
      details: process.env.NODE_ENV === 'development' ? details : undefined
    }
  }, { status });
} 