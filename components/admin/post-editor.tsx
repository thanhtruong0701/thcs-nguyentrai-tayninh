'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';

interface PostBlock {
  id: string;
  type: 'text' | 'image' | 'video';
  content: any;
}

export function PostEditor() {
  const [blocks, setBlocks] = useState<PostBlock[]>([]);
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');

  const addBlock = (type: 'text' | 'image' | 'video') => {
    const newBlock: PostBlock = {
      id: Date.now().toString(),
      type,
      content: { text: '', url: '', alt: '' }
    };
    setBlocks([...blocks, newBlock]);
  };

  const updateBlock = (id: string, content: any) => {
    setBlocks(blocks.map(b => b.id === id ? { ...b, content } : b));
  };

  const deleteBlock = (id: string) => {
    setBlocks(blocks.filter(b => b.id !== id));
  };

  const moveBlock = (id: string, direction: 'up' | 'down') => {
    const index = blocks.findIndex(b => b.id === id);
    if (direction === 'up' && index > 0) {
      const newBlocks = [...blocks];
      [newBlocks[index], newBlocks[index - 1]] = [newBlocks[index - 1], newBlocks[index]];
      setBlocks(newBlocks);
    } else if (direction === 'down' && index < blocks.length - 1) {
      const newBlocks = [...blocks];
      [newBlocks[index], newBlocks[index + 1]] = [newBlocks[index + 1], newBlocks[index]];
      setBlocks(newBlocks);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-2xl font-bold mb-4">Tiêu đề bài viết</h2>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nhập tiêu đề bài viết"
          className="mb-4"
        />
        <Textarea
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          placeholder="Nhập tóm tắt bài viết"
          rows={3}
        />
      </Card>

      <Card className="p-6">
        <h2 className="text-2xl font-bold mb-4">Nội dung</h2>
        <div className="flex gap-2 mb-6">
          <Button onClick={() => addBlock('text')}>Thêm Text</Button>
          <Button onClick={() => addBlock('image')}>Thêm Hình ảnh</Button>
          <Button onClick={() => addBlock('video')}>Thêm Video</Button>
        </div>

        <div className="space-y-4">
          {blocks.map((block, index) => (
            <Card key={block.id} className="p-4 border-2">
              <div className="flex justify-between items-start mb-3">
                <span className="font-semibold">{block.type === 'text' ? 'Văn bản' : block.type === 'image' ? 'Hình ảnh' : 'Video'}</span>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => moveBlock(block.id, 'up')}
                    disabled={index === 0}
                  >
                    ↑
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => moveBlock(block.id, 'down')}
                    disabled={index === blocks.length - 1}
                  >
                    ↓
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => deleteBlock(block.id)}
                  >
                    Xóa
                  </Button>
                </div>
              </div>

              {block.type === 'text' && (
                <Textarea
                  value={block.content.text}
                  onChange={(e) => updateBlock(block.id, { ...block.content, text: e.target.value })}
                  placeholder="Nhập nội dung văn bản"
                  rows={5}
                />
              )}

              {block.type === 'image' && (
                <div className="space-y-3">
                  <Input
                    value={block.content.url}
                    onChange={(e) => updateBlock(block.id, { ...block.content, url: e.target.value })}
                    placeholder="Nhập URL hình ảnh"
                  />
                  <Input
                    value={block.content.alt}
                    onChange={(e) => updateBlock(block.id, { ...block.content, alt: e.target.value })}
                    placeholder="Nhập mô tả hình ảnh (alt text)"
                  />
                </div>
              )}

              {block.type === 'video' && (
                <Input
                  value={block.content.url}
                  onChange={(e) => updateBlock(block.id, { ...block.content, url: e.target.value })}
                  placeholder="Nhập URL video YouTube hoặc Vimeo"
                />
              )}
            </Card>
          ))}

          {blocks.length === 0 && (
            <p className="text-center text-gray-500 py-8">Chưa có khối nội dung nào. Bắt đầu thêm khối nội dung ở trên.</p>
          )}
        </div>
      </Card>

      <div className="flex gap-3 justify-end">
        <Button variant="outline">Hủy</Button>
        <Button>Lưu bài viết</Button>
      </div>
    </div>
  );
}
