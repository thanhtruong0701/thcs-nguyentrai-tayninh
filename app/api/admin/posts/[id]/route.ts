import { NextRequest, NextResponse } from 'next/server';
import { readData, writeData } from '@/lib/json-db';
import { getPostById } from '@/lib/db';
import { cookies } from 'next/headers';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const post = await getPostById(id, true); // Include unpublished for admin
    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }
    return NextResponse.json(post);
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get('admin_token');
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { blocks, ...postData } = body;
    
    const posts = readData<any>('posts.json');
    const index = posts.findIndex((p: any) => p.id === id);

    if (index === -1) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    posts[index] = { ...posts[index], ...postData, updated_at: new Date().toISOString() };
    writeData('posts.json', posts);

    // Update blocks
    if (blocks) {
      let allBlocks = readData<any>('blocks.json');
      // Remove old blocks for this post
      allBlocks = allBlocks.filter((b: any) => b.post_id !== id);
      
      // Add new blocks
      const newBlocks = blocks.map((b: any, i: number) => ({
        id: b.id || Math.random().toString(36).substr(2, 9),
        post_id: id,
        block_type: b.type,
        content: b.content,
        block_order: i
      }));
      
      allBlocks.push(...newBlocks);
      writeData('blocks.json', allBlocks);
    }

    return NextResponse.json(posts[index]);
  } catch (error) {
    console.error('Patch error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get('admin_token');
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const posts = readData<any>('posts.json');
    const newPosts = posts.filter((p: any) => p.id !== id);
    writeData('posts.json', newPosts);

    // Delete blocks
    const allBlocks = readData<any>('blocks.json');
    const remainingBlocks = allBlocks.filter((b: any) => b.post_id !== id);
    writeData('blocks.json', remainingBlocks);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
