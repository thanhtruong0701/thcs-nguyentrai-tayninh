import { NextRequest, NextResponse } from 'next/server';
import { readData, writeData, generateId } from '@/lib/json-db';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('admin_token');

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const posts = readData<any>('posts.json');
    const categories = readData<any>('categories.json');
    const authors = readData<any>('admin_users.json');

    const result = posts.map((p: any) => ({
      ...p,
      category: categories.find((c: any) => c.id === p.category_id),
      author: authors.find((a: any) => a.id === p.author_id)
    })).sort((a: any, b: any) => new Date(b.created_at || b.published_at).getTime() - new Date(a.created_at || a.published_at).getTime());

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error fetching posts:', error);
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
    const { title, slug, excerpt, category_id, school_id, author_id, blocks, is_published } = body;

    const posts = readData<any>('posts.json');
    const newPost = {
      id: generateId(),
      title,
      slug: slug || title.toLowerCase().replace(/\s+/g, '-'),
      excerpt,
      category_id: category_id || "1",
      school_id: school_id || "1",
      author_id: author_id || "1",
      is_published: !!is_published,
      created_at: new Date().toISOString(),
      published_at: is_published ? new Date().toISOString() : null
    };

    posts.push(newPost);
    writeData('posts.json', posts);

    // Insert content blocks
    if (blocks && blocks.length > 0) {
      const contentBlocks = readData<any>('blocks.json');
      const newBlocks = blocks.map((block: any, index: number) => ({
        id: generateId(),
        post_id: newPost.id,
        block_type: block.type,
        content: block.content,
        block_order: index
      }));

      contentBlocks.push(...newBlocks);
      writeData('blocks.json', contentBlocks);
    }

    return NextResponse.json(newPost);
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
