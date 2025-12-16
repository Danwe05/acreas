import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { ObjectId } from 'mongodb';

// GET single news
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = await getDatabase();
    const news = await db
      .collection('news')
      .findOne({ _id: new ObjectId(params.id) });

    if (!news) {
      return NextResponse.json(
        { error: 'Actualité non trouvée' },
        { status: 404 }
      );
    }

    return NextResponse.json({ news });
  } catch (error) {
    console.error('Get news error:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la récupération de l\'actualité' },
      { status: 500 }
    );
  }
}

// PUT update news
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const body = await req.json();
    const { title, content, excerpt, image, seoTitle, seoDescription, published } = body;

    const slug = title
      ? title
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
      : undefined;

    const updateData: any = {
      updatedAt: new Date()
    };

    if (title !== undefined) updateData.title = title;
    if (content !== undefined) updateData.content = content;
    if (excerpt !== undefined) updateData.excerpt = excerpt;
    if (image !== undefined) updateData.image = image;
    if (slug !== undefined) updateData.slug = slug;
    if (seoTitle !== undefined) updateData.seoTitle = seoTitle;
    if (seoDescription !== undefined) updateData.seoDescription = seoDescription;
    if (published !== undefined) updateData.published = published;

    const db = await getDatabase();
    const result = await db
      .collection('news')
      .updateOne({ _id: new ObjectId(params.id) }, { $set: updateData });

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'Actualité non trouvée' },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: 'Actualité mise à jour avec succès' });
  } catch (error) {
    console.error('Update news error:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la mise à jour de l\'actualité' },
      { status: 500 }
    );
  }
}

// DELETE news
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const db = await getDatabase();
    const result = await db
      .collection('news')
      .deleteOne({ _id: new ObjectId(params.id) });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Actualité non trouvée' },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: 'Actualité supprimée avec succès' });
  } catch (error) {
    console.error('Delete news error:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la suppression de l\'actualité' },
      { status: 500 }
    );
  }
}