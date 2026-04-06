import { NextRequest, NextResponse } from 'next/server';
import { readData, writeData } from '@/lib/json-db';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  try {
    const categories = readData<any>('categories.json');
    return NextResponse.json(categories);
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
    const categories = readData<any>('categories.json');
    
    const newCategory = {
      id: Math.random().toString(36).substr(2, 9),
      name: body.name,
      slug: body.slug || body.name.toLowerCase().replace(/\s+/g, '-'),
      school_id: '1'
    };

    categories.push(newCategory);
    writeData('categories.json', categories);

    return NextResponse.json(newCategory);
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
