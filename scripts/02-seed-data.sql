-- Seed initial data for the school website

-- Insert school
INSERT INTO schools (name, logo_url, description, address, phone, email, website) 
VALUES (
  'Trường THCS Nguyễn Trãi',
  'https://via.placeholder.com/200',
  'Trường Trung học cơ sở Nguyễn Trãi là một trong những trường giáo dục hàng đầu tại Tây Ninh',
  'Tây Ninh, Việt Nam',
  '+84 (0) 123 456 789',
  'info@nguyentrai.edu.vn',
  'https://nguyentrai.edu.vn'
)
ON CONFLICT DO NOTHING;

-- Insert admin user
INSERT INTO admin_users (school_id, email, password_hash, full_name, role, is_active)
VALUES (
  (SELECT id FROM schools WHERE email = 'info@nguyentrai.edu.vn' LIMIT 1),
  'admin@example.com',
  '$2b$10$YN3.dSWEu8WL.YS6XT6qI.QLGvLPmMT8hWJGRsHMpJkUVR/Nh9wpe',
  'Admin User',
  'admin',
  true
)
ON CONFLICT DO NOTHING;

-- Insert categories
INSERT INTO post_categories (school_id, name, slug, description, category_order)
SELECT 
  s.id,
  'Tin tức',
  'tin-tuc',
  'Tin tức và sự kiện của trường',
  1
FROM schools s WHERE s.email = 'info@nguyentrai.edu.vn'
ON CONFLICT DO NOTHING;

INSERT INTO post_categories (school_id, name, slug, description, category_order)
SELECT 
  s.id,
  'Thông báo',
  'thong-bao',
  'Các thông báo quan trọng',
  2
FROM schools s WHERE s.email = 'info@nguyentrai.edu.vn'
ON CONFLICT DO NOTHING;

INSERT INTO post_categories (school_id, name, slug, description, category_order)
SELECT 
  s.id,
  'Hoạt động',
  'hoat-dong',
  'Các hoạt động của trường',
  3
FROM schools s WHERE s.email = 'info@nguyentrai.edu.vn'
ON CONFLICT DO NOTHING;

INSERT INTO post_categories (school_id, name, slug, description, category_order)
SELECT 
  s.id,
  'Học bổng',
  'hoc-bong',
  'Thông tin về học bổng',
  4
FROM schools s WHERE s.email = 'info@nguyentrai.edu.vn'
ON CONFLICT DO NOTHING;

INSERT INTO post_categories (school_id, name, slug, description, category_order)
SELECT 
  s.id,
  'Tuyển sinh',
  'tuyen-sinh',
  'Thông tin tuyển sinh',
  5
FROM schools s WHERE s.email = 'info@nguyentrai.edu.vn'
ON CONFLICT DO NOTHING;

-- Insert menu items
INSERT INTO menu_items (school_id, title, slug, menu_order, is_visible)
SELECT 
  s.id,
  'Trang chủ',
  '/',
  1,
  true
FROM schools s WHERE s.email = 'info@nguyentrai.edu.vn'
ON CONFLICT DO NOTHING;

INSERT INTO menu_items (school_id, title, slug, menu_order, is_visible)
SELECT 
  s.id,
  'Tin tức',
  '/posts',
  2,
  true
FROM schools s WHERE s.email = 'info@nguyentrai.edu.vn'
ON CONFLICT DO NOTHING;

INSERT INTO menu_items (school_id, title, slug, menu_order, is_visible)
SELECT 
  s.id,
  'Về chúng tôi',
  '/about',
  3,
  true
FROM schools s WHERE s.email = 'info@nguyentrai.edu.vn'
ON CONFLICT DO NOTHING;

INSERT INTO menu_items (school_id, title, slug, menu_order, is_visible)
SELECT 
  s.id,
  'Liên hệ',
  '/contact',
  4,
  true
FROM schools s WHERE s.email = 'info@nguyentrai.edu.vn'
ON CONFLICT DO NOTHING;

-- Insert sample posts
INSERT INTO posts (school_id, category_id, author_id, title, slug, excerpt, is_published, published_at)
SELECT
  s.id,
  pc.id,
  au.id,
  'Chào mừng đến với website trường THCS Nguyễn Trãi',
  'chao-mung-website',
  'Đây là bài viết đầu tiên trên website của trường. Website này được xây dựng để cung cấp thông tin cập nhật về trường.',
  true,
  NOW()
FROM schools s
CROSS JOIN post_categories pc
CROSS JOIN admin_users au
WHERE s.email = 'info@nguyentrai.edu.vn' 
  AND pc.slug = 'tin-tuc'
  AND au.email = 'admin@example.com'
ON CONFLICT DO NOTHING;
