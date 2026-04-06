import { readData } from './json-db';

// Helper to check if DB is available (always true for JSON)
export function isDbAvailable(): boolean {
  return true;
}

// Fetch published posts
export async function getPublishedPosts(limit?: number) {
  const posts = readData<any>('posts.json');
  const categories = readData<any>('categories.json');
  const authors = readData<any>('admin_users.json');

  const result = posts
    .filter((p: any) => p.is_published)
    .map((p: any) => ({
      ...p,
      category: categories.find((c: any) => c.id === p.category_id),
      author: authors.find((a: any) => a.id === p.author_id)
    }))
    .sort((a: any, b: any) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());

  return limit ? result.slice(0, limit) : result;
}

// Fetch single post by ID or Slug
export async function getPostById(idOrSlug: string, includeUnpublished: boolean = false) {
  const posts = readData<any>('posts.json');
  const categories = readData<any>('categories.json');
  const authors = readData<any>('admin_users.json');
  const blocks = readData<any>('blocks.json');

  const post = posts.find((p: any) => 
    (p.id === idOrSlug || p.slug === idOrSlug) && (includeUnpublished || p.is_published)
  );
  if (!post) return null;

  return {
    ...post,
    category: categories.find((c: any) => c.id === post.category_id),
    author: authors.find((a: any) => a.id === post.author_id),
    content_blocks: blocks.filter((b: any) => b.post_id === post.id)
  };
}

// Fetch posts by category
export async function getPostsByCategory(slug: string, limit?: number) {
  const categories = readData<any>('categories.json');
  const category = categories.find((c: any) => c.slug === slug);
  if (!category) return { data: [], count: 0 };

  const posts = await getPublishedPosts();
  const filtered = posts.filter((p: any) => p.category_id === category.id);

  return {
    data: limit ? filtered.slice(0, limit) : filtered,
    count: filtered.length
  };
}

// Fetch categories
export async function getCategories() {
  return readData<any>('categories.json')
    .sort((a: any, b: any) => (a.category_order || 0) - (b.category_order || 0));
}

// Fetch school info with theme config
export async function getSchoolInfo() {
  const schools = readData<any>('schools.json');
  return schools[0] || null;
}

// Fetch site widgets by position
export async function getSiteWidgets(position?: string) {
  const widgets = readData<any>('site_widgets.json');
  const result = widgets
    .filter((w: any) => w.is_active)
    .sort((a: any, b: any) => (a.widget_order || 0) - (b.widget_order || 0));

  return position ? result.filter((w: any) => w.position === position) : result;
}

// Fetch hierarchical menu items
export async function getMenuItems() {
  const data = readData<any>('menu_items.json')
    .filter((item: any) => item.is_visible)
    .sort((a: any, b: any) => (a.menu_order || 0) - (b.menu_order || 0));
  
  // Build hierarchy (simple 2-level)
  const parents = data.filter((item: any) => !item.parent_id);
  return parents.map((parent: any) => ({
    ...parent,
    children: data.filter((child: any) => child.parent_id === parent.id)
  }));
}

// Dummy export to keep compatibility
export const supabase = null as any;
