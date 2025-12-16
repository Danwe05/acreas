import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

// GET all projects
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const domain = searchParams.get('domain');
    const published = searchParams.get('published');
    const limit = searchParams.get('limit');

    const db = await getDatabase();
    const filter: any = {};

    if (domain) filter.domain = domain;
    if (published !== null && published !== undefined) {
      filter.published = published === 'true';
    }

    let query = db
      .collection('projects')
      .find(filter)
      .sort({ createdAt: -1 });

    // Apply limit if specified
    if (limit) {
      query = query.limit(parseInt(limit));
    }

    const projects = await query.toArray();

    return NextResponse.json({ 
      projects,
      count: projects.length
    });
  } catch (error) {
    console.error('Get projects error:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des projets' },
      { status: 500 }
    );
  }
}

// POST create project
export async function POST(req: NextRequest) {
  try {
    // Check authentication using cookie instead of Authorization header
    const token = req.cookies.get('token')?.value;
    
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
    }

    const body = await req.json();
    const {
      title,
      description,
      domain,
      images,
      partner,
      funding,
      year,
      location,
      seoTitle,
      seoDescription,
      published
    } = body;

    if (!title || !description || !domain) {
      return NextResponse.json(
        { error: 'Champs requis manquants' },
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
    
    // Check if slug already exists
    const existingProject = await db.collection('projects').findOne({ slug });
    if (existingProject) {
      return NextResponse.json(
        { error: 'Un projet avec ce titre existe déjà' },
        { status: 400 }
      );
    }

    const project = {
      title,
      description,
      domain,
      images: images || [],
      partner: partner || '',
      funding: funding || '',
      year: year || new Date().getFullYear(),
      location: location || '',
      slug,
      seoTitle: seoTitle || title,
      seoDescription: seoDescription || description.substring(0, 160),
      published: published !== undefined ? published : true,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('projects').insertOne(project);

    return NextResponse.json({
      message: 'Projet créé avec succès',
      project: { ...project, _id: result.insertedId }
    }, { status: 201 });
  } catch (error) {
    console.error('Create project error:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la création du projet' },
      { status: 500 }
    );
  }
}