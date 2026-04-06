import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
  try {
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    
    if (!fs.existsSync(uploadsDir)) {
      return NextResponse.json([]);
    }

    const files = fs.readdirSync(uploadsDir);
    const images = files.filter(file => {
      const ext = path.extname(file).toLowerCase();
      return ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'].includes(ext);
    }).map(file => ({
      name: file,
      url: `/uploads/${file}`,
      size: fs.statSync(path.join(uploadsDir, file)).size,
      createdAt: fs.statSync(path.join(uploadsDir, file)).birthtime
    }));

    return NextResponse.json(images.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()));
  } catch (error) {
    console.error('List images error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
