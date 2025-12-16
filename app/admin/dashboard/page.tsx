'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, FileText, Newspaper, Image as ImageIcon } from 'lucide-react';
import ProjectsTab from '@/components/ProjectsTab';
import ProjectModal from '@/components/ProjectModal';
import NewsTab from '@/components/NewsTab';
import NewsModal from '@/components/NewsModal';

// Types
interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface Project {
  _id?: string;
  title: string;
  description: string;
  domain: string;
  images: string[];
  partner: string;
  funding: string;
  year: number;
  location: string;
  slug?: string;
  seoTitle?: string;
  seoDescription?: string;
  published: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

interface News {
  _id?: string;
  title: string;
  content: string;
  excerpt: string;
  image: string;
  slug?: string;
  seoTitle?: string;
  seoDescription?: string;
  published: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const AdminDashboard = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'projects' | 'news' | 'images'>('projects');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Projects state
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showProjectModal, setShowProjectModal] = useState(false);

  // News state
  const [news, setNews] = useState<News[]>([]);
  const [selectedNews, setSelectedNews] = useState<News | null>(null);
  const [showNewsModal, setShowNewsModal] = useState(false);

  const API_BASE = '';

  // Get cookie helper
  const getCookie = (name: string) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift();
    return '';
  };

  // Verify authentication on mount
  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/auth/verify`, {
          credentials: 'include'
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
          setLoading(false);
        } else {
          router.push('/admin/login');
        }
      } catch (error) {
        console.error('Auth verification error:', error);
        router.push('/admin/login');
      }
    };

    verifyAuth();
  }, [router]);

  // Fetch data based on active tab
  useEffect(() => {
    if (user) {
      if (activeTab === 'projects') fetchProjects();
      if (activeTab === 'news') fetchNews();
    }
  }, [user, activeTab]);

  // Logout
  const handleLogout = () => {
    document.cookie = 'token=; path=/; max-age=0';
    router.push('/admin/login');
  };

  // ==================== PROJECTS ====================
  const fetchProjects = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE}/api/projects`, {
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to fetch projects');
      }

      const data = await response.json();
      setProjects(data.projects || []);
    } catch (err: any) {
      console.error('Error fetching projects:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProject = async (project: Project) => {
    setLoading(true);
    setError('');
    
    try {
      const url = project._id 
        ? `${API_BASE}/api/projects/${project._id}`
        : `${API_BASE}/api/projects`;
      
      const method = project._id ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(project)
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to save project');
      }

      await fetchProjects();
      setShowProjectModal(false);
      setSelectedProject(null);
    } catch (err: any) {
      console.error('Error saving project:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE}/api/projects/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to delete project');
      }

      await fetchProjects();
    } catch (err: any) {
      console.error('Error deleting project:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ==================== NEWS ====================
  const fetchNews = async () => {
    setLoading(true);
    setError('');
    try {
      const token = getCookie('token');
      const response = await fetch(`${API_BASE}/api/news`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch news');
      }

      const data = await response.json();
      setNews(data.news || []);
    } catch (err: any) {
      console.error('Error fetching news:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveNews = async (newsItem: News) => {
    setLoading(true);
    setError('');
    
    try {
      const token = getCookie('token');
      const url = newsItem._id 
        ? `${API_BASE}/api/news/${newsItem._id}`
        : `${API_BASE}/api/news`;
      
      const method = newsItem._id ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newsItem)
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to save news');
      }

      await fetchNews();
      setShowNewsModal(false);
      setSelectedNews(null);
    } catch (err: any) {
      console.error('Error saving news:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteNews = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette actualité ?')) return;

    setLoading(true);
    setError('');

    try {
      const token = getCookie('token');
      const response = await fetch(`${API_BASE}/api/news/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to delete news');
      }

      await fetchNews();
    } catch (err: any) {
      console.error('Error deleting news:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (loading && !user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement du tableau de bord...</p>
        </div>
      </div>
    );
  }

  // Main Dashboard
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">
            ACREAS Admin Dashboard
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              Bienvenue, {user?.name}
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <LogOut size={18} />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b sticky top-[73px] z-30">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex gap-8">
            <button
              onClick={() => setActiveTab('projects')}
              className={`py-4 px-2 border-b-2 font-medium transition ${
                activeTab === 'projects'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <FileText className="inline mr-2" size={18} />
              Projets
            </button>
            <button
              onClick={() => setActiveTab('news')}
              className={`py-4 px-2 border-b-2 font-medium transition ${
                activeTab === 'news'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Newspaper className="inline mr-2" size={18} />
              Actualités
            </button>
            <button
              onClick={() => setActiveTab('images')}
              className={`py-4 px-2 border-b-2 font-medium transition ${
                activeTab === 'images'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <ImageIcon className="inline mr-2" size={18} />
              Images
            </button>
          </nav>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 pt-4">
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        </div>
      )}

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'projects' && (
          <ProjectsTab
            projects={projects}
            onEdit={(project: Project) => {
              setSelectedProject(project);
              setShowProjectModal(true);
            }}
            onDelete={handleDeleteProject}
            onCreate={() => {
              setSelectedProject(null);
              setShowProjectModal(true);
            }}
          />
        )}

        {activeTab === 'news' && (
          <NewsTab
            news={news}
            onEdit={(newsItem: News) => {
              setSelectedNews(newsItem);
              setShowNewsModal(true);
            }}
            onDelete={handleDeleteNews}
            onCreate={() => {
              setSelectedNews(null);
              setShowNewsModal(true);
            }}
          />
        )}

        {activeTab === 'images' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <p className="text-gray-600">Section Images - À implémenter</p>
          </div>
        )}
      </main>

      {/* Project Modal */}
      {showProjectModal && (
        <ProjectModal
          project={selectedProject}
          onSave={handleSaveProject}
          onClose={() => {
            setShowProjectModal(false);
            setSelectedProject(null);
          }}
        />
      )}

      {/* News Modal */}
      {showNewsModal && (
        <NewsModal
          newsItem={selectedNews}
          onSave={handleSaveNews}
          onClose={() => {
            setShowNewsModal(false);
            setSelectedNews(null);
          }}
        />
      )}
    </div>
  );
};

export default AdminDashboard;