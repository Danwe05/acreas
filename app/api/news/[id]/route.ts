// app/blog/[id]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

interface News {
  _id: string;
  title: string;
  content: string;
  excerpt: string;
  image: string;
  slug: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

interface RelatedNews {
  _id: string;
  title: string;
  image: string;
  slug: string;
  createdAt: string;
}

export default function BlogPost() {
  const params = useParams();
  const [news, setNews] = useState<News | null>(null);
  const [relatedNews, setRelatedNews] = useState<RelatedNews[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [comment, setComment] = useState({ name: '', email: '', website: '', message: '' });

  useEffect(() => {
    if (params.id) {
      fetchNews();
      fetchRelatedNews();
    }
  }, [params.id]);

  const fetchNews = async () => {
    try {
      setLoading(true);
      console.log('Fetching news with ID:', params.id);
      
      // Try fetching by slug first, then by ID
      let response = await fetch(`/api/news?slug=${params.id}`);
      let data = await response.json();
      
      // If not found by slug, try by ID
      if (!data.news || (Array.isArray(data.news) && data.news.length === 0)) {
        console.log('Not found by slug, trying by ID');
        response = await fetch(`/api/news/${params.id}`);
        data = await response.json();
      }
      
      if (!response.ok || !data.news) {
        throw new Error('Actualité non trouvée');
      }

      // Handle both array and single object responses
      const newsItem = Array.isArray(data.news) ? data.news[0] : data.news;
      setNews(newsItem);
      setLoading(false);
    } catch (err: any) {
      console.error('Error fetching news:', err);
      setError(err.message);
      setLoading(false);
    }
  };

  const fetchRelatedNews = async () => {
    try {
      const response = await fetch('/api/news?published=true&limit=4');
      
      if (response.ok) {
        const data = await response.json();
        // Filter out current news item
        const filtered = data.news.filter((item: RelatedNews) => item._id !== params.id);
        setRelatedNews(filtered.slice(0, 4));
      }
    } catch (err) {
      console.error('Error fetching related news:', err);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Comment submitted:', comment);
    // TODO: Implement comment submission to API
    alert('Commentaire soumis ! (Fonctionnalité à implémenter)');
    setComment({ name: '', email: '', website: '', message: '' });
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-center">
            <div className="spinner-border text-primary mb-4" role="status">
              <span className="sr-only">Chargement...</span>
            </div>
            <p className="text-gray-600">Chargement de l'actualité...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !news) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-red-800 mb-2">Erreur</h2>
            <p className="text-red-600">{error || 'Actualité non trouvée'}</p>
            <Link href="/" className="inline-block mt-4 text-blue-600 hover:underline">
              ← Retour à l'accueil
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="mb-6">
        <nav className="flex text-sm text-gray-600">
          <Link href="/" className="hover:text-blue-600">Accueil</Link>
          <span className="mx-2">/</span>
          <Link href="/#actualites" className="hover:text-blue-600">Actualités</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{news.title}</span>
        </nav>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content */}
        <div className="lg:w-2/3">
          {/* Article Header */}
          <article className="mb-8">
            <h1 className="text-4xl font-bold mb-4 text-gray-900">{news.title}</h1>
            
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
              <span>Par <span className="font-semibold text-gray-900">A-CREAS</span></span>
              <span>•</span>
              <span>Le {formatDate(news.createdAt)}</span>
            </div>

            {/* Featured Image */}
            {news.image && (
              <div className="mb-6 rounded-lg overflow-hidden">
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-auto"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/img/blog-placeholder.jpg';
                  }}
                />
              </div>
            )}

            {/* Article Content */}
            <div className="prose prose-lg max-w-none">
              <div 
                className="text-gray-700 leading-relaxed whitespace-pre-wrap"
                dangerouslySetInnerHTML={{ __html: news.content }}
              />
            </div>
          </article>

          {/* Share Buttons */}
          <div className="mb-8 pb-8 border-b">
            <h3 className="text-lg font-semibold mb-3">Partager cet article</h3>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                Facebook
              </button>
              <button className="px-4 py-2 bg-blue-400 text-white rounded hover:bg-blue-500 transition">
                Twitter
              </button>
              <button className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-800 transition">
                LinkedIn
              </button>
            </div>
          </div>

          {/* Related Posts */}
          {relatedNews.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-6">Actualités Connexes</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedNews.map((item) => (
                  <Link 
                    key={item._id} 
                    href={`/blog/${item._id}`}
                    className="border rounded-lg overflow-hidden hover:shadow-lg transition group"
                  >
                    <div className="relative h-48">
                      <img
                        src={item.image || '/img/blog-placeholder.jpg'}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/img/blog-placeholder.jpg';
                        }}
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition line-clamp-2">
                        {item.title}
                      </h3>
                      <div className="flex gap-3 text-xs text-gray-600 mt-2">
                        <span>Par A-CREAS</span>
                        <span>•</span>
                        <span>{formatDate(item.createdAt)}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Comment Form */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Laisser un commentaire</h2>
            <form onSubmit={handleCommentSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block mb-2 font-semibold text-gray-700">
                    Nom *
                  </label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    value={comment.name}
                    onChange={(e) => setComment({...comment, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block mb-2 font-semibold text-gray-700">
                    Email *
                  </label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    value={comment.email}
                    onChange={(e) => setComment({...comment, email: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                  />
                </div>
              </div>
              <div>
                <label htmlFor="website" className="block mb-2 font-semibold text-gray-700">
                  Site web
                </label>
                <input 
                  type="url" 
                  id="website" 
                  value={comment.website}
                  onChange={(e) => setComment({...comment, website: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>
              <div>
                <label htmlFor="message" className="block mb-2 font-semibold text-gray-700">
                  Message *
                </label>
                <textarea 
                  id="message" 
                  rows={5} 
                  required
                  value={comment.message}
                  onChange={(e) => setComment({...comment, message: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition font-semibold"
              >
                Publier le commentaire
              </button>
            </form>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:w-1/3">
          {/* Search */}
          <div className="mb-8 bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-bold mb-4">Rechercher</h3>
            <form className="flex">
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="flex-1 px-4 py-2 border border-gray-300 rounded-l focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
              <button 
                type="submit" 
                className="px-4 py-2 bg-blue-600 text-white rounded-r hover:bg-blue-700 transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </form>
          </div>

          {/* Recent Posts */}
          {relatedNews.length > 0 && (
            <div className="mb-8 bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold mb-4">Articles Récents</h3>
              <div className="space-y-4">
                {relatedNews.map((item) => (
                  <Link 
                    key={item._id}
                    href={`/blog/${item._id}`}
                    className="flex gap-3 group"
                  >
                    <div className="w-20 h-20 flex-shrink-0 rounded overflow-hidden">
                      <img
                        src={item.image || '/img/blog-placeholder.jpg'}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/img/blog-placeholder.jpg';
                        }}
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm group-hover:text-blue-600 transition line-clamp-2">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-600 mt-1">
                        {formatDate(item.createdAt)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Categories */}
          <div className="mb-8 bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-bold mb-4">Catégories</h3>
            <ul className="space-y-2">
              <li className="flex justify-between py-2 border-b">
                <Link href="#" className="hover:text-blue-600 transition">Réalisations</Link>
                <span className="text-gray-600">(12)</span>
              </li>
              <li className="flex justify-between py-2 border-b">
                <Link href="#" className="hover:text-blue-600 transition">Architecture</Link>
                <span className="text-gray-600">(8)</span>
              </li>
              <li className="flex justify-between py-2 border-b">
                <Link href="#" className="hover:text-blue-600 transition">Événements</Link>
                <span className="text-gray-600">(5)</span>
              </li>
              <li className="flex justify-between py-2">
                <Link href="#" className="hover:text-blue-600 transition">Actualités</Link>
                <span className="text-gray-600">(15)</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="bg-blue-600 text-white rounded-lg shadow p-6">
            <h3 className="text-lg font-bold mb-3">Newsletter</h3>
            <p className="text-sm mb-4">
              Abonnez-vous pour recevoir nos dernières actualités et réalisations.
            </p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="w-full px-4 py-2 rounded text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300" 
              />
              <button 
                type="submit" 
                className="w-full px-4 py-2 bg-white text-blue-600 rounded hover:bg-gray-100 transition font-semibold"
              >
                S'abonner
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}