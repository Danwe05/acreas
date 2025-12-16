'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import ImageUploader from '@/components/ImageUploader';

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

interface UploadedImage {
  url: string;
  publicId: string;
  width: number;
  height: number;
}

interface NewsModalProps {
  newsItem: News | null;
  onSave: (newsItem: News) => void;
  onClose: () => void;
}

export default function NewsModal({ newsItem, onSave, onClose }: NewsModalProps) {
  const [formData, setFormData] = useState<News>(
    newsItem || {
      title: '',
      content: '',
      excerpt: '',
      image: '',
      seoTitle: '',
      seoDescription: '',
      published: true
    }
  );

  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>(
    newsItem?.image ? [{ url: newsItem.image, publicId: '', width: 0, height: 0 }] : []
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
      image: images.length > 0 ? images[0].url : ''
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Auto-generate excerpt if not provided
    const excerpt = formData.excerpt || formData.content.substring(0, 200) + '...';
    
    // Set SEO defaults if not provided
    const newsToSave = {
      ...formData,
      excerpt,
      seoTitle: formData.seoTitle || formData.title,
      seoDescription: formData.seoDescription || excerpt.substring(0, 160)
    };
    
    onSave(newsToSave);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl my-8">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white rounded-t-lg z-10">
          <h2 className="text-2xl font-bold text-gray-800">
            {newsItem ? 'Modifier l\'Actualité' : 'Nouvelle Actualité'}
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
                Titre de l'actualité *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ex: Inauguration du nouveau centre de formation"
                required
              />
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contenu *
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                rows={12}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Rédigez le contenu complet de votre actualité..."
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.content.length} caractères
              </p>
            </div>

            {/* Excerpt */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Extrait
              </label>
              <textarea
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Résumé court de l'actualité (laissez vide pour auto-génération)"
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.excerpt.length} caractères - Un bon extrait fait entre 150-200 caractères
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
              Image de couverture
            </h3>
            <ImageUploader
              onUploadComplete={handleImageUploadComplete}
              maxImages={1}
              folder="news"
              existingImages={uploadedImages}
            />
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
                placeholder="Laissez vide pour utiliser le titre de l'actualité"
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
                placeholder="Laissez vide pour utiliser l'extrait"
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
              id="newsPublished"
              name="published"
              checked={formData.published}
              onChange={handleChange}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="newsPublished" className="text-sm font-medium text-gray-700">
              Publier immédiatement
            </label>
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-4 border-t sticky bottom-0 bg-white">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition"
            >
              {newsItem ? 'Mettre à jour' : 'Créer l\'actualité'}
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