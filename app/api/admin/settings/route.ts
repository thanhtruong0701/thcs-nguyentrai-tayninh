import { NextRequest, NextResponse } from 'next/server';
import { readData, writeData } from '@/lib/json-db';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  try {
    const schools = readData<any>('schools.json');
    return NextResponse.json(schools[0] || {});
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('admin_token');

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const schools = readData<any>('schools.json');
    
    // Map UI keys to DB keys if they differ
    const updatedSchool = {
      ...schools[0],
      school_name: body.schoolName || schools[0].school_name,
      parent_name: body.parentName || schools[0].parent_name,
      address: body.address || schools[0].address,
      phone: body.phone || schools[0].phone,
      email: body.email || schools[0].email,
      website_url: body.website || schools[0].website_url,
      logo_url: body.logoUrl || schools[0].logo_url,
      banner_url: body.bannerUrl || schools[0].banner_url,
      primary_color: body.primaryColor || schools[0].primary_color,
      accent_color: body.accentColor || schools[0].accent_color,
    };

    writeData('schools.json', [updatedSchool]);

    return NextResponse.json(updatedSchool);
  } catch (error) {
    console.error('Settings update error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
