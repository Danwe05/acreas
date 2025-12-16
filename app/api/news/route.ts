import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

// GET all news
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const published = searchParams.get('published');
    const limit = parseInt(searchParams.get('limit') || '10');
    const slug = searchParams.get('slug');

    const db = await getDatabase();
    const filter: any = {};

    // Filter by slug if provided
    if (slug) {
      filter.slug = slug;
      const news = await db
        .collection('news')
        .findOne(filter);
      
      if (!news) {
        return NextResponse.json(
          { error: 'Actualité non trouvée' },
          { status: 404 }
        );
      }
      
      return NextResponse.json({ news });
    }

    // Filter by published status if provided
    if (published !== null) filter.published = published === 'true';

    const news = await db
      .collection('news')
      .find(filter)
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();

    return NextResponse.json({ news });
  } catch (error) {
    console.error('Get news error:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des actualités' },
      { status: 500 }
    );
  }
}

// POST create news
export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const body = await req.json();
    const { title, content, excerpt, image, seoTitle, seoDescription, published } = body;

    if (!title || !content) {
      return NextResponse.json(
        { error: 'Titre et contenu requis' },
        { status: 400 }
      );
    }

    const slug = title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const db = await getDatabase();
    
    // Check if slug already exists and make it unique if needed
    let uniqueSlug = slug;
    let counter = 1;
    while (await db.collection('news').findOne({ slug: uniqueSlug })) {
      uniqueSlug = `${slug}-${counter}`;
      counter++;
    }

    const newsItem = {
      title,
      content,
      excerpt: excerpt || content.substring(0, 200) + '...',
      image: image || '',
      slug: uniqueSlug,
      seoTitle: seoTitle || title,
      seoDescription: seoDescription || (excerpt || content).substring(0, 160),
      published: published !== undefined ? published : true,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('news').insertOne(newsItem);

    return NextResponse.json({
      message: 'Actualité créée avec succès',
      news: { ...newsItem, _id: result.insertedId }
    });
  } catch (error) {
    console.error('Create news error:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la création de l\'actualité' },
      { status: 500 }
    );
  }
}