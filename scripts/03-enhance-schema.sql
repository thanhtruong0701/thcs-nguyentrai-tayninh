-- Enhance the schema for full CMS control and UI matching
-- thcsbinhphu.hoaloi.edu.vn matching features

-- Add theme_config to schools table
ALTER TABLE schools 
ADD COLUMN IF NOT EXISTS theme_config JSONB DEFAULT '{
  "primaryColor": "#0056b3",
  "secondaryColor": "#f8f9fa",
  "accentColor": "#ffc107",
  "fontFamily": "Inter, sans-serif",
  "layoutType": "three-column",
  "showSidebarLeft": true,
  "showSidebarRight": true
}';

-- Add favicon_url to schools table
ALTER TABLE schools ADD COLUMN IF NOT EXISTS favicon_url TEXT;

-- Site widgets table for sidebar/footer components
CREATE TABLE IF NOT EXISTS site_widgets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'news', 'links', 'stats', 'html', 'calendar'
  content JSONB,
  widget_order INT DEFAULT 0,
  position VARCHAR(50) DEFAULT 'sidebar_left', -- 'sidebar_left', 'sidebar_right', 'footer_1', 'footer_2'
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Layout templates table for pre-defined post/page structures
-- (Already exists as post_templates, but let's ensure it's flexible)
ALTER TABLE post_templates 
ADD COLUMN IF NOT EXISTS category_filter UUID REFERENCES post_categories(id) ON DELETE SET NULL;

-- Add custom_css to schools for advanced styling from admin
ALTER TABLE schools ADD COLUMN IF NOT EXISTS custom_css TEXT;

-- Create index for widgets
CREATE INDEX idx_site_widgets_school_id ON site_widgets(school_id);
CREATE INDEX idx_site_widgets_position ON site_widgets(position);

-- RLS for widgets
ALTER TABLE site_widgets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read widgets" ON site_widgets
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage widgets" ON site_widgets
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE admin_users.id = (auth.jwt() ->> 'sub')::uuid 
      AND admin_users.school_id = site_widgets.school_id
    )
  );

-- Seed some widgets mimicking the reference site
INSERT INTO site_widgets (school_id, title, type, content, widget_order, position)
VALUES (
  (SELECT id FROM schools LIMIT 1),
  'Thông báo mới',
  'news',
  '{"category_slug": "thong-bao", "limit": 5}',
  1,
  'sidebar_left'
),
(
  (SELECT id FROM schools LIMIT 1),
  'Lịch công tác',
  'links',
  '{"links": [{"title": "Lịch tuần này", "url": "/posts/lich-tuan"}, {"title": "Kế hoạch tháng", "url": "/posts/ke-hoach-thang"}]}',
  2,
  'sidebar_left'
),
(
  (SELECT id FROM schools LIMIT 1),
  'Thống kê truy cập',
  'stats',
  '{"online": 12, "today": 450, "total": 125000}',
  1,
  'sidebar_right'
);
