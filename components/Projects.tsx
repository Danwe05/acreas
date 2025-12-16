'use client';

import { useEffect, useState } from 'react';

interface Project {
  _id: string;
  title: string;
  description: string;
  domain: string;
  images: string[];
  partner: string;
  funding: string;
  year: number;
  location: string;
  slug: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

type FilterType = '*' | 'complete' | 'running' | 'upcoming';

const DOMAIN_TO_CATEGORY: Record<string, FilterType> = {
  'agriculture': 'complete',
  'education': 'running',
  'health': 'upcoming',
  'infrastructure': 'complete',
  'environment': 'running',
  'technology': 'upcoming'
};

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('*');
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [displayCount, setDisplayCount] = useState(6);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    filterProjects();
  }, [activeFilter, projects]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/projects?published=true');
      
      if (!response.ok) {
        throw new Error('Failed to fetch projects');
      }

      const data = await response.json();
      setProjects(data.projects || []);
      setLoading(false);
    } catch (err: any) {
      console.error('Error fetching projects:', err);
      setError(err.message);
      setLoading(false);
    }
  };

  const filterProjects = () => {
    if (activeFilter === '*') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(
        projects.filter(project => {
          const category = DOMAIN_TO_CATEGORY[project.domain] || 'complete';
          return category === activeFilter;
        })
      );
    }
  };

  const handleFilter = (filter: FilterType) => {
    setActiveFilter(filter);
    setDisplayCount(6);
  };

  const handleLoadMore = () => {
    setDisplayCount(prev => prev + 6);
  };

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  const displayedProjects = filteredProjects.slice(0, displayCount);
  const hasMore = displayCount < filteredProjects.length;

  if (loading) {
    return (
      <div className="portfolio">
        <div className="container">
          <div className="section-header text-center">
            <p>Our Projects</p>
            <h2>Visit Our Projects</h2>
          </div>
          <div className="row">
            <div className="col-12 text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="sr-only">Loading...</span>
              </div>
              <p className="mt-3">Chargement des projets...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="portfolio">
        <div className="container">
          <div className="section-header text-center">
            <p>Our Projects</p>
            <h2>Visit Our Projects</h2>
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

  return (
    <>
      <div className="portfolio">
        <div className="container">
          <div className="section-header text-center">
            <p>Our Projects</p>
            <h2>Visit Our Projects</h2>
          </div>
          
          <div className="row">
            <div className="col-12">
              <ul id="portfolio-flters">
                <li
                  data-filter="*"
                  className={activeFilter === '*' ? 'filter-active' : ''}
                  onClick={() => handleFilter('*')}
                >
                  All
                </li>
                <li
                  data-filter=".complete"
                  className={activeFilter === 'complete' ? 'filter-active' : ''}
                  onClick={() => handleFilter('complete')}
                >
                  Complete
                </li>
                <li
                  data-filter=".running"
                  className={activeFilter === 'running' ? 'filter-active' : ''}
                  onClick={() => handleFilter('running')}
                >
                  Running
                </li>
                <li
                  data-filter=".upcoming"
                  className={activeFilter === 'upcoming' ? 'filter-active' : ''}
                  onClick={() => handleFilter('upcoming')}
                >
                  Upcoming
                </li>
              </ul>
            </div>
          </div>

          {displayedProjects.length === 0 ? (
            <div className="row">
              <div className="col-12 text-center py-5">
                <p>Aucun projet disponible pour cette catégorie.</p>
              </div>
            </div>
          ) : (
            <div className="row portfolio-container">
              {displayedProjects.map((project, index) => {
                const category = DOMAIN_TO_CATEGORY[project.domain] || 'complete';
                const delay = `${(index % 6) * 0.1 + 0.1}s`;
                const mainImage = project.images && project.images.length > 0 
                  ? project.images[0] 
                  : '/img/portfolio-placeholder.jpg';

                return (
                  <div
                    key={project._id}
                    className={`col-lg-4 col-md-6 col-sm-12 portfolio-item ${category} wow fadeInUp`}
                    data-wow-delay={delay}
                  >
                    <div className="portfolio-warp">
                      <div className="portfolio-img">
                        <img 
                          src={mainImage} 
                          alt={project.title}
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/img/portfolio-placeholder.jpg';
                          }}
                        />
                        <div className="portfolio-overlay">
                          <p>{project.description}</p>
                        </div>
                      </div>
                      <div className="portfolio-text">
                        <h3>{project.title}</h3>
                        <a
                          className="btn"
                          onClick={(e) => {
                            e.preventDefault();
                            openModal(project);
                          }}
                          style={{ cursor: 'pointer' }}
                        >
                          +
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {hasMore && (
            <div className="row">
              <div className="col-12 load-more">
                <button 
                  className="btn" 
                  onClick={handleLoadMore}
                >
                  Load More
                </button>
              </div>
            </div>
          )}

          <div className="row mt-3">
            <div className="col-12 text-center">
              <p className="text-muted">
                Affichage de {displayedProjects.length} sur {filteredProjects.length} projets
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && selectedProject && (
        <div 
          className="modal-backdrop"
          onClick={closeModal}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
            padding: '20px'
          }}
        >
          <div 
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#fff',
              borderRadius: '8px',
              maxWidth: '900px',
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto',
              position: 'relative',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
            }}
          >
            <button
              onClick={closeModal}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'rgba(0, 0, 0, 0.5)',
                color: '#fff',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                fontSize: '24px',
                cursor: 'pointer',
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(0, 0, 0, 0.8)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0, 0, 0, 0.5)'}
            >
              ×
            </button>

            <div style={{ padding: '0' }}>
              <img
                src={selectedProject.images && selectedProject.images.length > 0 
                  ? selectedProject.images[0] 
                  : '/img/portfolio-placeholder.jpg'}
                alt={selectedProject.title}
                style={{
                  width: '100%',
                  height: 'auto',
                  maxHeight: '500px',
                  objectFit: 'cover',
                  borderTopLeftRadius: '8px',
                  borderTopRightRadius: '8px'
                }}
              />
              
              <div style={{ padding: '30px' }}>
                <h2 style={{ marginBottom: '20px', color: '#333' }}>
                  {selectedProject.title}
                </h2>
                
                <div style={{ marginBottom: '20px' }}>
                  <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#666' }}>
                    {selectedProject.description}
                  </p>
                </div>

                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '15px',
                  marginTop: '20px',
                  paddingTop: '20px',
                  borderTop: '1px solid #eee'
                }}>
                  <div>
                    <strong style={{ color: '#333' }}>Domain:</strong>
                    <p style={{ margin: '5px 0 0 0', color: '#666' }}>{selectedProject.domain}</p>
                  </div>
                  <div>
                    <strong style={{ color: '#333' }}>Year:</strong>
                    <p style={{ margin: '5px 0 0 0', color: '#666' }}>{selectedProject.year}</p>
                  </div>
                  <div>
                    <strong style={{ color: '#333' }}>Location:</strong>
                    <p style={{ margin: '5px 0 0 0', color: '#666' }}>{selectedProject.location}</p>
                  </div>
                  {selectedProject.partner && (
                    <div>
                      <strong style={{ color: '#333' }}>Partner:</strong>
                      <p style={{ margin: '5px 0 0 0', color: '#666' }}>{selectedProject.partner}</p>
                    </div>
                  )}
                  {selectedProject.funding && (
                    <div>
                      <strong style={{ color: '#333' }}>Funding:</strong>
                      <p style={{ margin: '5px 0 0 0', color: '#666' }}>{selectedProject.funding}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}