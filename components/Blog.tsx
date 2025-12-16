'use client';

import { useEffect, useState } from 'react';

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

export function Blog() {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/news?published=true&limit=3');
      
      if (!response.ok) {
        throw new Error('Failed to fetch news');
      }

      const data = await response.json();
      setNews(data.news || []);
      setLoading(false);
    } catch (err: any) {
      console.error('Error fetching news:', err);
      setError(err.message);
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getWowDelay = (index: number) => {
    if (index === 0) return '0.2s';
    if (index === 2) return '0.2s';
    return '';
  };

  if (loading) {
    return (
      <div className="blog">
        <div className="container">
          <div className="section-header text-center">
            <p>Actualités</p>
            <h2>Nos Dernières Réalisations</h2>
          </div>
          <div className="row">
            <div className="col-12 text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="sr-only">Loading...</span>
              </div>
              <p className="mt-3">Chargement des actualités...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="blog">
        <div className="container">
          <div className="section-header text-center">
            <p>Actualités</p>
            <h2>Nos Dernières Réalisations</h2>
          </div>
          <div className="row">
            <div className="col-12 text-center py-5">
              <div className="alert alert-danger">
                Erreur: {error}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (news.length === 0) {
    return (
      <div className="blog">
        <div className="container">
          <div className="section-header text-center">
            <p>Actualités</p>
            <h2>Nos Dernières Réalisations</h2>
          </div>
          <div className="row">
            <div className="col-12 text-center py-5">
              <p className="text-muted">Aucune actualité disponible pour le moment.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="blog">
      <div className="container">
        <div className="section-header text-center">
          <p>Actualités</p>
          <h2>Nos Dernières Réalisations</h2>
        </div>
        <div className="row">
          {news.map((item, index) => (
            <div 
              key={item._id} 
              className="col-lg-4 col-md-6 wow fadeInUp" 
              data-wow-delay={getWowDelay(index)}
            >
              <div className="blog-item">
                <div className="blog-img">
                  <img 
                    src={item.image || '/img/blog-placeholder.jpg'} 
                    alt={item.title}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/img/blog-placeholder.jpg';
                    }}
                  />
                </div>
                <div className="blog-title">
                  <h3>{item.title}</h3>
                  <a className="btn" href={`/news/${item.slug || item._id}`}>+</a>
                </div>
                <div className="blog-meta">
                  <p>Par<a href="">A-CREAS</a></p>
                  <p>Le<a href="">{formatDate(item.createdAt)}</a></p>
                </div>
                <div className="blog-text">
                  <p>{item.excerpt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}