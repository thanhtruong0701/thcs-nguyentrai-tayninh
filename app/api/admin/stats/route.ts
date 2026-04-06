import { NextRequest, NextResponse } from 'next/server';
import { readData } from '@/lib/json-db';
import fs from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
  try {
    const posts = readData<any>('posts.json');
    const categories = readData<any>('categories.json');
    
    // Count images in public/uploads
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    let imageCount = 0;
    if (fs.existsSync(uploadsDir)) {
      imageCount = fs.readdirSync(uploadsDir).filter(file => {
        const ext = path.extname(file).toLowerCase();
        return ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'].includes(ext);
      }).length;
    }

    return NextResponse.json({
      posts: posts.length,
      categories: categories.length,
      images: imageCount,
      views: 0 // Placeholder for now
    });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
