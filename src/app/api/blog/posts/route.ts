import { supabaseAdmin } from '@/lib/supabase-admin';
import { NextRequest, NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/admin-auth';

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function safeJsonParse<T>(jsonString: string | null | undefined, fallback: T): T {
  if (!jsonString) return fallback;
  try {
    return typeof jsonString === 'string' ? JSON.parse(jsonString) : jsonString as T;
  } catch (error) {
    console.warn('Failed to parse JSON:', error);
    return fallback;
  }
}

interface SupabasePostRow {
  id: string;
  title: string;
  titleAr?: string;
  slug: string;
  excerpt?: string;
  excerptAr?: string;
  content?: string;
  contentAr?: string;
  featuredImageUrl?: string;
  authorId?: string;
  categoryId?: string;
  status: string;
  tags?: string;
  viewCount?: number;
  readTimeMinutes?: number;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
  author?: { id: string; name: string; image?: string };
  category?: { id: string; name: string; slug: string; color?: string };
  media?: { url: string; mediaType: string }[];
}

function resolveFeaturedImageUrl(post: SupabasePostRow): string {
  // Prefer the stored featuredImageUrl if it's a full URL
  if (post.featuredImageUrl?.startsWith('http')) return post.featuredImageUrl;

  // Fall back to first linked BlogMedia with a valid URL
  if (post.media?.length) {
    const imageMedia = post.media.find(m => m.mediaType === 'image' && m.url?.startsWith('http'));
    if (imageMedia) return imageMedia.url;
  }

  return '';
}

// GET /api/blog/posts - List all posts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const categoryId = searchParams.get('categoryId');
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = parseInt(searchParams.get('pageSize') || '10');
    const search = searchParams.get('search');

    let query = supabaseAdmin
      .from('BlogPost')
      .select('*, author:User(id, name, image), category:BlogCategory(*), media:BlogMedia(url, mediaType)', { count: 'exact' });

    if (status && status !== 'all') {
      query = query.eq('status', status);
    }

    if (categoryId) {
      query = query.eq('categoryId', categoryId);
    }

    if (search) {
      const searchPattern = `%${search.toLowerCase()}%`;
      query = query.or(`title.ilike.${searchPattern},excerpt.ilike.${searchPattern}`);
    }

    const { data: posts, count: total, error } = await query
      .order('createdAt', { ascending: false })
      .range((page - 1) * pageSize, page * pageSize - 1);

    if (error) throw error;

    const formattedPosts = (posts || []).map((post: SupabasePostRow) => ({
      id: post.id,
      title: post.title,
      title_ar: post.titleAr || '',
      slug: post.slug,
      excerpt: post.excerpt || '',
      excerpt_ar: post.excerptAr || '',
      content: safeJsonParse(post.content, { type: 'doc', content: [] }),
      content_ar: safeJsonParse(post.contentAr, { type: 'doc', content: [] }),
      featured_image_url: resolveFeaturedImageUrl(post),
      author_id: post.authorId,
      category_id: post.categoryId || '',
      tags: safeJsonParse(post.tags, []),
      status: post.status as 'draft' | 'published' | 'review',
      published_at: post.publishedAt || '',
      created_at: post.createdAt,
      updated_at: post.updatedAt,
      view_count: post.viewCount,
      read_time_minutes: post.readTimeMinutes,
      author: post.author ? {
        id: post.author.id,
        name: post.author.name || 'Unknown',
        avatar_url: post.author.image || '',
      } : undefined,
      category: post.category ? {
        id: post.category.id,
        name: post.category.name,
        slug: post.category.slug,
        color: post.category.color || '',
      } : undefined,
    }));

    return NextResponse.json({
      data: formattedPosts,
      pagination: {
        page,
        pageSize,
        total: total || 0,
        totalPages: Math.ceil((total || 0) / pageSize),
      },
    });
  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 });
  }
}

// No strict auth check - follows product.actions.ts pattern
// The admin pages are already protected by middleware/layout
async function getDefaultAuthorId(): Promise<string> {
  const { data: adminUser } = await supabaseAdmin
    .from('User')
    .select('id')
    .eq('role', 'ADMIN')
    .limit(1)
    .maybeSingle();
  return adminUser?.id || 'user_admin_01';
}

// POST /api/blog/posts - Create a new post
export async function POST(request: NextRequest) {
  try {
    const { session, errorResponse } = await requireAdminSession();
    if (errorResponse) return errorResponse;

    const authorId = session?.user?.id || (await getDefaultAuthorId());

    const body = await request.json();
    const { title, titleAr, content, contentAr, excerpt, excerptAr, categoryId, tags, featuredImageUrl, status, metaTitle, metaDescription } = body;

    if (!title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 });
    }

    const slug = generateSlug(title);

    // Ensure unique slug
    let counter = 1;
    let uniqueSlug = slug;

    while (true) {
      const { data: existing } = await supabaseAdmin
        .from('BlogPost')
        .select('id')
        .eq('slug', uniqueSlug)
        .single();

      if (!existing) break;

      uniqueSlug = `${slug}-${counter}`;
      counter++;
    }

    const { data: post, error } = await supabaseAdmin
      .from('BlogPost')
      .insert({
        title,
        titleAr: titleAr || null,
        slug: uniqueSlug,
        content: JSON.stringify(content || { type: 'doc', content: [] }),
        contentAr: contentAr ? JSON.stringify(contentAr) : null,
        excerpt: excerpt || '',
        excerptAr: excerptAr || null,
        categoryId: categoryId || null,
        tags: JSON.stringify(tags || []),
        featuredImageUrl: featuredImageUrl || null,
        status: status || 'draft',
        authorId,
        publishedAt: status === 'published' ? new Date().toISOString() : null,
        metaTitle: metaTitle || null,
        metaDescription: metaDescription || null,
        readTimeMinutes: Math.max(1, Math.ceil((content?.content?.length || 0) / 200)),
      })
      .select('*, author:User(id, name, image), category:BlogCategory(*), media:BlogMedia(*)')
      .single();

    if (error) throw error;

    // If featured image URL is provided, link it to the post in BlogMedia
    if (featuredImageUrl && !featuredImageUrl.startsWith('data:') && !featuredImageUrl.startsWith('blob:')) {
      // Check if media already exists (from upload API)
      const { data: existingMedia } = await supabaseAdmin
        .from('BlogMedia')
        .select('id')
        .eq('url', featuredImageUrl)
        .is('postId', null)
        .limit(1)
        .single();

      if (existingMedia) {
        // Link existing media to post
        await supabaseAdmin
          .from('BlogMedia')
          .update({ postId: post.id })
          .eq('id', existingMedia.id);
      } else {
        // Create new media entry
        await supabaseAdmin
          .from('BlogMedia')
          .insert({
            postId: post.id,
            mediaType: 'image',
            url: featuredImageUrl,
          });
      }
    }

    return NextResponse.json({ id: post.id, slug: post.slug }, { status: 201 });
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
  }
}
