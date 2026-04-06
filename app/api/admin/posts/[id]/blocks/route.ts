import { NextRequest, NextResponse } from 'next/server';
import { readData } from '@/lib/json-db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const allBlocks = readData<any>('blocks.json');
    const postBlocks = allBlocks
      .filter((b: any) => b.post_id === id)
      .sort((a: any, b: any) => (a.block_order || 0) - (b.block_order || 0));

    return NextResponse.json(postBlocks);
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
