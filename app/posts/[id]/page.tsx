import React from 'react';
import Link from 'next/link';

import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Sidebar } from '@/components/sidebar';
import { getPostById, getMenuItems, getSchoolInfo, getPublishedPosts } from '@/lib/db';
import { Calendar, User, Tag, ChevronRight, ChevronLeft } from 'lucide-react';

const FALLBACK_POSTS: Record<string, any> = {
  'le-khai-giang-2025-2026': {
    id: '1',
    title: 'TRƯỜNG THCS NGUYỄN TRÃI TỔ CHỨC LỄ KHAI GIẢNG NĂM HỌC 2025-2026',
    slug: 'le-khai-giang-2025-2026',
    published_at: '2025-09-05',
    thumbnail_url: null,
    category: { name: 'Bản tin nhà trường', slug: 'ban-tin' },
    author: { full_name: 'Ban biên tập' },
    content_blocks: [
      { id: '1', block_type: 'text', content: { text: 'Ngày 5/9/2025, trong không khí tưng bừng náo nhiệt của mùa thu năm học mới, Trường THCS Nguyễn Trãi long trọng tổ chức Lễ khai giảng năm học 2025-2026 với sự tham dự đông đảo của thầy cô giáo, phụ huynh và toàn thể học sinh.' }, block_order: 0 },
      { id: '2', block_type: 'heading', content: { text: 'Không khí rộn ràng ngày khai giảng', level: 2 }, block_order: 1 },
      { id: '3', block_type: 'text', content: { text: 'Lễ khai giảng được tổ chức trang nghiêm, đúng theo quy định. Ban Giám hiệu nhà trường đã phát biểu khai mạc, nhắc nhở học sinh về ý thức học tập và rèn luyện đạo đức. Nhiều học sinh đã bày tỏ quyết tâm học tốt, rèn luyện ngoan trong năm học mới.' }, block_order: 2 },
      { id: '4', block_type: 'text', content: { text: 'Trường THCS Nguyễn Trãi tự hào là một trong những trường đạt chuẩn quốc gia tại Tây Ninh, với đội ngũ giáo viên giàu kinh nghiệm và tâm huyết. Năm học 2025-2026, nhà trường tiếp tục đổi mới phương pháp dạy học, ứng dụng công nghệ thông tin nhằm nâng cao chất lượng giáo dục.' }, block_order: 3 },
    ],
  },
};

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });
}

function renderBlock(block: any) {
  switch (block.block_type) {
    case 'heading':
      const Tag = `h${block.content?.level || 2}` as keyof React.JSX.IntrinsicElements;
      return (
        <Tag key={block.id} style={{
          fontSize: block.content?.level === 2 ? '18px' : '16px',
          fontWeight: 700,
          color: '#1a1a1a',
          margin: '16px 0 8px',
          paddingLeft: '10px',
          borderLeft: '4px solid #BAE6FD',
        }}>
          {block.content?.text}
        </Tag>
      );
    case 'text':
      return (
        <p key={block.id} style={{
          margin: '0 0 12px',
          fontSize: '14px',
          lineHeight: 1.8,
          color: '#333',
          textAlign: 'justify',
        }}>
          {block.content?.text}
        </p>
      );
    case 'image':
      return (
        <div key={block.id} style={{ margin: '16px 0', textAlign: 'center' }}>
          <img
            src={block.content?.url}
            alt={block.content?.alt || ''}
            style={{ maxWidth: '100%', borderRadius: 4, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
          />
          {block.content?.caption && (
            <p style={{ fontSize: 12, color: '#888', marginTop: 6, fontStyle: 'italic' }}>
              {block.content.caption}
            </p>
          )}
        </div>
      );
    case 'quote':
      return (
        <blockquote key={block.id} style={{
          background: '#fff5f5',
          borderLeft: '4px solid #BAE6FD',
          padding: '12px 16px',
          margin: '16px 0',
          fontStyle: 'italic',
          color: '#555',
          borderRadius: '0 4px 4px 0',
        }}>
          {block.content?.text}
        </blockquote>
      );
    default:
      return null;
  }
}

async function getData(id: string) {
  try {
    const [post, menuItems, schoolInfo, recentPosts] = await Promise.all([
      getPostById(id),
      getMenuItems(),
      getSchoolInfo(),
      getPublishedPosts(5)
    ]);
    return { post, menuItems, schoolInfo, recentPosts };
  } catch {
    return { post: FALLBACK_POSTS[id] || null, menuItems: [], schoolInfo: null, recentPosts: [] };
  }
}

export default async function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { post, menuItems, schoolInfo, recentPosts } = await getData(id);

  if (!post) {
    notFound();
  }

  const blocks = (post as any).content_blocks || [];
  const sortedBlocks = [...blocks].sort((a: any, b: any) => a.block_order - b.block_order);

  return (
    <>
      <Header 
        menuItems={menuItems} 
        schoolName={schoolInfo?.school_name} 
        logoUrl={schoolInfo?.logo_url} 
        bannerUrl={schoolInfo?.banner_url}
        parentName={schoolInfo?.parent_name}
        phone={schoolInfo?.phone}
        email={schoolInfo?.email}
      />
      <main>
        <div className="site-container">
          {/* Breadcrumb */}
          <div style={{ padding: '10px 0', fontSize: 13, color: '#666', borderBottom: '1px solid #e0e0e0', marginBottom: 12 }}>
            <Link href="/" style={{ color: '#BAE6FD' }}>Trang chủ</Link>
            {' '} &rsaquo; {' '}
            <Link href="/posts" style={{ color: '#BAE6FD' }}>Tin tức</Link>
            {' '} &rsaquo; {' '}
            <span>{(post as any).category?.name}</span>
          </div>

          <div className="main-layout">
            <div className="main-content">
              <div className="widget-box">
                {/* Post header */}
                <div style={{ padding: '16px 16px 0' }}>
                  <h1 style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: '#1a1a1a',
                    lineHeight: 1.4,
                    margin: '0 0 12px',
                    textTransform: 'uppercase',
                  }}>
                    {(post as any).title}
                  </h1>
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 12,
                    fontSize: 12.5,
                    color: '#888',
                    paddingBottom: 12,
                    borderBottom: '1px solid #eee',
                    marginBottom: 16,
                  }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Calendar size={13} /> {formatDate((post as any).published_at)}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <User size={13} /> {(post as any).author?.full_name}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Tag size={13} /> {(post as any).category?.name}
                    </span>
                  </div>
                </div>

                {/* Post content blocks */}
                <div style={{ padding: '0 16px 16px' }}>
                  {sortedBlocks.length > 0 ? (
                    sortedBlocks.map((block: any) => renderBlock(block))
                  ) : (
                    <p style={{ color: '#888', fontStyle: 'italic' }}>
                      Bài viết này chưa có nội dung chi tiết.
                    </p>
                  )}
                </div>

                {/* Navigation */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  borderTop: '1px solid #eee',
                  gap: 12,
                }}>
                  <Link href="/posts" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    color: '#BAE6FD',
                    fontSize: 13,
                    fontWeight: 600,
                  }}>
                    <ChevronLeft size={16} /> Quay lại danh sách
                  </Link>
                  <Link href="/" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    color: '#BAE6FD',
                    fontSize: 13,
                    fontWeight: 600,
                  }}>
                    Trang chủ <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            </div>

            <Sidebar recentPosts={recentPosts} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
