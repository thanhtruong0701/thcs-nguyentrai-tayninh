import { NextRequest, NextResponse } from 'next/server';
import { readData, writeData } from '@/lib/json-db';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  try {
    const items = readData<any>('menu_items.json');
    return NextResponse.json(items);
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('admin_token');

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    // For simplicity, we expect the whole menu array in POST for saving state
    if (Array.isArray(body)) {
      writeData('menu_items.json', body);
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
  } catch (error) {
    console.error('Menu save error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
