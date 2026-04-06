import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Sidebar } from '@/components/sidebar';
import { getPublishedPosts, getCategories, getPostsByCategory, getMenuItems, getSchoolInfo } from '@/lib/db';
import { Calendar, ChevronRight, Search } from 'lucide-react';

interface SearchParams { cat?: string; page?: string; q?: string }

const FALLBACK_POSTS = [
  { id: '1', title: 'TRƯỜNG THCS NGUYỄN TRÃI TỔ CHỨC LỄ KHAI GIẢNG NĂM HỌC 2025-2026', slug: 'le-khai-giang-2025-2026', excerpt: 'Ngày 5/9/2025, Trường THCS Nguyễn Trãi long trọng tổ chức Lễ khai giảng...', published_at: '2025-09-05', thumbnail_url: null, category: { name: 'Bản tin nhà trường', slug: 'ban-tin' }, author: { full_name: 'Ban biên tập' } },
  { id: '2', title: 'Hội thi "Văn hay – Chữ tốt" năm học 2025-2026', slug: 'hoi-thi-van-hay-chu-tot', excerpt: 'Chiều ngày 15/12/2025, tổ Văn – Nghệ thuật đã tổ chức Hội thi...', published_at: '2025-12-15', thumbnail_url: null, category: { name: 'Hoạt động', slug: 'hoat-dong' }, author: { full_name: 'Ban biên tập' } },
  { id: '3', title: 'Chi đoàn Giáo viên hưởng ứng Ngày Chủ nhật xanh', slug: 'chu-nhat-xanh', excerpt: 'Thực hiện Ngày Chủ nhật xanh, Chi đoàn Giáo viên đã tổ chức hoạt động...', published_at: '2026-01-20', thumbnail_url: null, category: { name: 'Đoàn thể', slug: 'doan-the' }, author: { full_name: 'Đoàn trường' } },
  { id: '4', title: 'Kết quả tự đánh giá chất lượng giáo dục giai đoạn 2021-2025', slug: 'ket-qua-danh-gia', excerpt: 'Nhà trường công khai kết quả tự đánh giá chất lượng giáo dục theo quy định...', published_at: '2025-12-20', thumbnail_url: null, category: { name: 'Công khai', slug: 'cong-khai' }, author: { full_name: 'Ban biên tập' } },
  { id: '5', title: 'Lịch làm việc từ 23.3 đến ngày 29.3.2026', slug: 'lich-lam-viec-23-3-2026', excerpt: 'Lịch công tác tuần từ ngày 23 tháng 3 đến ngày 29 tháng 3 năm 2026...', published_at: '2026-03-23', thumbnail_url: null, category: { name: 'Lịch công tác', slug: 'lich-cong-tac' }, author: { full_name: 'Ban biên tập' } },
  { id: '6', title: 'Lễ kết nạp Đảng viên mới - Chi bộ Đảng THCS Nguyễn Trãi', slug: 'le-ket-nap-dang-vien-moi', excerpt: 'Chi bộ Đảng Trường THCS Nguyễn Trãi long trọng tổ chức Lễ kết nạp...', published_at: '2025-11-10', thumbnail_url: null, category: { name: 'Chi bộ Đảng', slug: 'chi-bo-dang' }, author: { full_name: 'Ban biên tập' } },
  { id: '7', title: 'Thông báo về công tác tuyển sinh đầu cấp năm học 2026-2027', slug: 'tuyen-sinh-2026-2027', excerpt: 'Trường THCS Nguyễn Trãi thông báo kế hoạch tuyển sinh đầu cấp...', published_at: '2026-02-01', thumbnail_url: null, category: { name: 'Thông báo', slug: 'thong-bao' }, author: { full_name: 'Ban biên tập' } },
  { id: '8', title: 'Phòng chống bệnh đau mắt đỏ trong trường học', slug: 'phong-chong-dau-mat-do', excerpt: 'Thực hiện công văn của Sở Y tế, nhà trường tăng cường phòng chống bệnh...', published_at: '2026-01-05', thumbnail_url: null, category: { name: 'Y tế học đường', slug: 'y-te' }, author: { full_name: 'Ban biên tập' } },
];

const FALLBACK_CATEGORIES = [
  { id: '1', name: 'Bản tin nhà trường', slug: 'ban-tin' },
  { id: '2', name: 'Hoạt động đoàn thể', slug: 'hoat-dong' },
  { id: '3', name: 'Thông báo', slug: 'thong-bao' },
  { id: '4', name: 'Lịch công tác', slug: 'lich-cong-tac' },
  { id: '5', name: 'Công khai', slug: 'cong-khai' },
  { id: '6', name: 'Chi bộ Đảng', slug: 'chi-bo-dang' },
  { id: '7', name: 'Y tế học đường', slug: 'y-te' },
];

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

async function getData(cat?: string) {
  try {
    const [posts, categories, menuItems, schoolInfo] = await Promise.all([
      getPublishedPosts(),
      getCategories(),
      getMenuItems(),
      getSchoolInfo()
    ]);
    return { 
      posts: posts || FALLBACK_POSTS, 
      categories: categories || FALLBACK_CATEGORIES,
      menuItems,
      schoolInfo
    };
  } catch {
    return { posts: FALLBACK_POSTS, categories: FALLBACK_CATEGORIES, menuItems: [], schoolInfo: null };
  }
}

export default async function PostsPage({ searchParams }: { searchParams: SearchParams }) {
  const { cat, q } = searchParams;
  const { posts, categories, menuItems, schoolInfo } = await getData(cat);

  let filtered = posts as any[];
  if (cat) {
    filtered = filtered.filter((p: any) => p.category?.slug === cat);
  }
  if (q) {
    filtered = filtered.filter((p: any) =>
      p.title?.toLowerCase().includes(q.toLowerCase()) ||
      p.excerpt?.toLowerCase().includes(q.toLowerCase())
    );
  }

  const currentCat = categories.find((c: any) => c.slug === cat);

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
            {currentCat ? <><Link href="/posts" style={{ color: '#BAE6FD' }}>Tin tức</Link> &rsaquo; {currentCat.name}</> : 'Tin tức'}
          </div>

          <div className="main-layout">
            <div className="main-content">
              {/* Search bar */}
              <div style={{ background: '#fff', border: '1px solid #e0e0e0', borderRadius: 3, padding: 10, marginBottom: 12 }}>
                <form method="GET" action="/posts" style={{ display: 'flex', gap: 8 }}>
                  <input
                    name="q"
                    defaultValue={q}
                    placeholder="Tìm kiếm bài viết..."
                    style={{ flex: 1, border: '1px solid #ddd', borderRadius: 3, padding: '7px 12px', fontSize: 13, outline: 'none' }}
                  />
                  <button type="submit" style={{ background: '#BAE6FD', color: '#fff', border: 'none', borderRadius: 3, padding: '7px 16px', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>
                    🔍 Tìm
                  </button>
                </form>
              </div>

              {/* Category tabs */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                <Link
                  href="/posts"
                  style={{
                    padding: '5px 12px',
                    borderRadius: 3,
                    fontSize: 13,
                    fontWeight: 600,
                    background: !cat ? '#BAE6FD' : '#f0f0f0',
                    color: !cat ? '#fff' : '#333',
                    textDecoration: 'none',
                  }}
                >
                  Tất cả
                </Link>
                {categories.map((c: any) => (
                  <Link
                    key={c.id}
                    href={`/posts?cat=${c.slug}`}
                    style={{
                      padding: '5px 12px',
                      borderRadius: 3,
                      fontSize: 13,
                      fontWeight: 600,
                      background: cat === c.slug ? '#BAE6FD' : '#f0f0f0',
                      color: cat === c.slug ? '#fff' : '#333',
                      textDecoration: 'none',
                    }}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>

              {/* Post list */}
              <div className="widget-box">
                <div className="section-header">
                  📰 {currentCat?.name || 'Tất cả bài viết'}
                  <span style={{ marginLeft: 'auto', fontSize: 12, opacity: 0.8, fontWeight: 400 }}>
                    {filtered.length} bài viết
                  </span>
                </div>
                <div style={{ padding: '4px 12px' }}>
                  {filtered.length === 0 ? (
                    <p style={{ padding: '20px 0', textAlign: 'center', color: '#888' }}>
                      Không có bài viết nào.
                    </p>
                  ) : (
                    filtered.map((post: any) => (
                      <div key={post.id} className="post-card">
                        <div className="post-card-thumb">
                          <div style={{
                            width: '100%',
                            height: '100%',
                            background: 'linear-gradient(135deg, #BAE6FD22 0%, #BAE6FD44 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 28,
                          }}>
                            🏫
                          </div>
                        </div>
                        <div className="post-card-content">
                          <div className="post-card-meta">
                            <Calendar size={11} style={{ display: 'inline', marginRight: 3 }} />
                            {formatDate(post.published_at)} &nbsp;|&nbsp; {post.author?.full_name || 'Ban biên tập'} &nbsp;|&nbsp; {post.category?.name}
                          </div>
                          <div className="post-card-title">
                            <Link href={`/posts/${post.slug || post.id}`}>{post.title}</Link>
                          </div>
                          <div className="post-card-excerpt">{post.excerpt}</div>
                        </div>
                      </div>
                    ))
                  )}
                  {filtered.length > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 6, padding: '20px 0', borderTop: '1px solid #eee' }}>
                      <button disabled style={{ padding: '6px 12px', borderRadius: 3, border: '1px solid #ddd', background: '#f9f9f9', color: '#999', fontSize: 13, cursor: 'not-allowed' }}>
                        &laquo; Trước
                      </button>
                      <button style={{ padding: '6px 12px', borderRadius: 3, border: '1px solid #BAE6FD', background: '#BAE6FD', color: '#fff', fontSize: 13, fontWeight: 700 }}>
                        1
                      </button>
                      <button style={{ padding: '6px 12px', borderRadius: 3, border: '1px solid #ddd', background: '#fff', color: '#333', fontSize: 13, cursor: 'pointer' }}>
                        2
                      </button>
                      <button style={{ padding: '6px 12px', borderRadius: 3, border: '1px solid #ddd', background: '#fff', color: '#333', fontSize: 13, cursor: 'pointer' }}>
                        3
                      </button>
                      <button style={{ padding: '6px 12px', borderRadius: 3, border: '1px solid #ddd', background: '#fff', color: '#333', fontSize: 13, cursor: 'pointer' }}>
                        Tiếp &raquo;
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <Sidebar recentPosts={posts.slice(0, 5)} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
