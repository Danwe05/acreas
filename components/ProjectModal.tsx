'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import ImageUploader from '@/components/ImageUploader';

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

interface UploadedImage {
  url: string;
  publicId: string;
  width: number;
  height: number;
}

interface ProjectModalProps {
  project: Project | null;
  onSave: (project: Project) => void;
  onClose: () => void;
}

export default function ProjectModal({ project, onSave, onClose }: ProjectModalProps) {
  const [formData, setFormData] = useState<Project>(
    project || {
      title: '',
      description: '',
      domain: 'agriculture',
      images: [],
      partner: '',
      funding: '',
      year: new Date().getFullYear(),
      location: '',
      seoTitle: '',
      seoDescription: '',
      published: true
    }
  );

  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>(
    project?.images?.map(url => ({ 
      url, 
      publicId: '', 
      width: 0, 
      height: 0 
    })) || []
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleImageUploadComplete = (images: UploadedImage[]) => {
    setUploadedImages(images);
    setFormData(prev => ({
      ...prev,
      images: images.map(img => img.url)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Set SEO defaults if not provided
    const projectToSave = {
      ...formData,
      seoTitle: formData.seoTitle || formData.title,
      seoDescription: formData.seoDescription || formData.description.substring(0, 160)
    };
    
    onSave(projectToSave);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl my-8">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white rounded-t-lg">
          <h2 className="text-2xl font-bold text-gray-800">
            {project ? 'Modifier le Projet' : 'Nouveau Projet'}
          </h2>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-gray-700 transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
              Informations de base
            </h3>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Titre du projet *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ex: Projet d'irrigation moderne"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Décrivez le projet en détail..."
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.description.length} caractères
              </p>
            </div>

            {/* Domain */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Domaine *
              </label>
              <select
                name="domain"
                value={formData.domain}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="agriculture">Agriculture</option>
                <option value="education">Éducation</option>
                <option value="health">Santé</option>
                <option value="infrastructure">Infrastructure</option>
                <option value="environment">Environnement</option>
                <option value="technology">Technologie</option>
              </select>
            </div>
          </div>

          {/* Images */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
              Images du projet
            </h3>
            <ImageUploader
              onUploadComplete={handleImageUploadComplete}
              maxImages={10}
              folder="projects"
              existingImages={uploadedImages}
            />
          </div>

          {/* Project Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
              Détails du projet
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Partner */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Partenaire
                </label>
                <input
                  type="text"
                  name="partner"
                  value={formData.partner}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: Banque Mondiale"
                />
              </div>

              {/* Funding */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Financement
                </label>
                <input
                  type="text"
                  name="funding"
                  value={formData.funding}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: 1,000,000 FCFA"
                />
              </div>

              {/* Year */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Année
                </label>
                <input
                  type="number"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  min="2000"
                  max="2100"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Localisation
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: Yaoundé, Cameroun"
                />
              </div>
            </div>
          </div>

          {/* SEO Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
              Référencement (SEO)
            </h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Titre SEO
              </label>
              <input
                type="text"
                name="seoTitle"
                value={formData.seoTitle}
                onChange={handleChange}
                maxLength={60}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Laissez vide pour utiliser le titre du projet"
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.seoTitle?.length || 0}/60 caractères
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description SEO
              </label>
              <textarea
                name="seoDescription"
                value={formData.seoDescription}
                onChange={handleChange}
                maxLength={160}
                rows={2}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Laissez vide pour utiliser la description du projet"
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.seoDescription?.length || 0}/160 caractères
              </p>
            </div>
          </div>

          {/* Published Toggle */}
          <div className="flex items-center gap-2 pt-4 border-t">
            <input
              type="checkbox"
              id="projectPublished"
              name="published"
              checked={formData.published}
              onChange={handleChange}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="projectPublished" className="text-sm font-medium text-gray-700">
              Publier immédiatement
            </label>
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-4 border-t sticky bottom-0 bg-white">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition"
            >
              {project ? 'Mettre à jour' : 'Créer le projet'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition"
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}