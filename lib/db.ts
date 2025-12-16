import clientPromise from './mongodb';

export async function getDatabase() {
  const client = await clientPromise;
  return client.db('acreas');
}

// Types
export interface User {
  _id?: string;
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'editor';
  createdAt: Date;
}

export interface Project {
  _id?: string;
  title: string;
  description: string;
  domain: string;
  images: string[];
  partner: string;
  funding: string;
  year: number;
  location: string;
  slug: string;
  seoTitle?: string;
  seoDescription?: string;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface News {
  _id?: string;
  title: string;
  content: string;
  excerpt: string;
  image: string;
  slug: string;
  seoTitle?: string;
  seoDescription?: string;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Image {
  _id?: string;
  url: string;
  publicId: string;
  filename: string;
  size: number;
  uploadedAt: Date;
  usedIn: string[];
}