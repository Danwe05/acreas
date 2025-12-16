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
    <div>
      {/* Breadcrumb */}
      <div className="page-header">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h2><span className="text-gray-900">{news.title}</span></h2>
            </div>
            <div className="col-12">
              <Link href="/" className="hover:text-blue-600">Accueil</Link>

              <Link href="/#actualites" className="hover:text-blue-600">Actualités</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="single pb-0">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div
                className="single-content wow fadeInUp"
                style={{ visibility: "visible", animationName: "fadeInUp" }}
              >
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
                  <span>Par <span className="font-semibold text-gray-900">A-CREAS</span></span>
                  <span>•</span>
                  <span>Le {formatDate(news.createdAt)}</span>
                </div>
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
                <h2>{news.title}</h2>
                 <div className="prose prose-lg max-w-none">
              <div 
                className="text-gray-700 leading-relaxed whitespace-pre-wrap"
                dangerouslySetInnerHTML={{ __html: news.content }}
              />
            </div>
              </div>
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
             
            </div>
            <div className="col-lg-4">
              <div className="sidebar">
                <div
                  className="sidebar-widget wow fadeInUp"
                  style={{ visibility: "visible", animationName: "fadeInUp" }}
                >
                  <div className="search-widget">
                    <form>
                      <input
                        className="form-control"
                        type="text"
                        placeholder="Search Keyword"
                      />
                      <button className="btn">
                        <i className="fa fa-search" />
                      </button>
                    </form>
                  </div>
                </div>
                <div
                  className="sidebar-widget wow fadeInUp"
                  style={{ visibility: "visible", animationName: "fadeInUp" }}
                >
                  <h2 className="widget-title">Articles Récents</h2>

                  <div className="recent-post">
                    {relatedNews.length > 0 && (
                      <div className="post-item">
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
                  </div>
                </div>
             
               
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}