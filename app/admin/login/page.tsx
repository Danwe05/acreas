'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, LogIn } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Check if already logged in via cookie
  useEffect(() => {
    const cookieToken = getCookie('token');
    if (cookieToken) {
      console.log('📌 Found existing token, verifying...');
      verifyToken(cookieToken);
    }
  }, []);

  const getCookie = (name: string) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift();
    return '';
  };

  const verifyToken = async (authToken: string) => {
    try {
      const response = await fetch('/api/auth/verify', {
        headers: { Authorization: `Bearer ${authToken}` }
      });

      if (response.ok) {
        console.log('✅ Token valid, redirecting to dashboard...');
        router.push('/admin/dashboard');
      } else {
        console.log('❌ Token invalid, clearing...');
        document.cookie = 'token=; path=/; max-age=0';
      }
    } catch (err) {
      console.error('❌ Token verification error:', err);
      document.cookie = 'token=; path=/; max-age=0';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    console.log('🚀 Submitting login...', { email: formData.email });

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      console.log('📡 Response status:', response.status);

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        console.error('❌ Response is not JSON:', contentType);
        throw new Error('Server returned HTML instead of JSON. Check your API routes.');
      }

      const data = await response.json();
      console.log('📦 Response data:', data);

      if (!response.ok) {
        throw new Error(data.error || 'Erreur de connexion');
      }

      // Store token in cookie (7 days)
      // Remove Secure flag for localhost testing
      const cookieString = `token=${data.token}; path=/; max-age=604800; SameSite=Lax`;
      document.cookie = cookieString;
      console.log('🍪 Setting cookie:', cookieString.substring(0, 50) + '...');

      // Verify cookie was set
      const setCookie = getCookie('token');
      console.log('🔍 Cookie verification:', setCookie ? 'Cookie found!' : 'Cookie NOT found!');
      console.log('🔍 Full cookie string:', setCookie?.substring(0, 50) + '...');

      if (!setCookie) {
        throw new Error('Failed to set authentication cookie');
      }

      setError('✓ Connexion réussie! Redirection...');
      console.log('🎯 About to redirect to /admin/dashboard');
      console.log('🎯 Current location:', window.location.href);

      // Use hard redirect to force middleware to run with new cookie
      setTimeout(() => {
        console.log('⏰ Forcing hard redirect with cookie:', getCookie('token')?.substring(0, 30));
        window.location.href = '/admin/dashboard';
      }, 500);
      
    } catch (error: any) {
      console.error('❌ Login error:', error);
      setError(error.message || 'Une erreur est survenue');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <LogIn className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            ACREAS Admin
          </h1>
          <p className="text-gray-600">
            Connectez-vous à votre espace d'administration
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label 
                htmlFor="email" 
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Adresse email
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                placeholder="admin@acreas.com"
                autoComplete="email"
                required
              />
            </div>

            <div>
              <label 
                htmlFor="password" 
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Mot de passe
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition pr-12"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {error && (
              <div className={`${error.startsWith('✓') ? 'bg-green-50 border-green-200 text-green-700' : 'bg-red-50 border-red-200 text-red-700'} border px-4 py-3 rounded-lg text-sm`}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <a 
              href="#" 
              className="text-sm text-blue-600 hover:text-blue-700 hover:underline"
            >
              Mot de passe oublié ?
            </a>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          © 2024 ACREAS. Tous droits réservés.
        </p>
      </div>
    </div>
  );
}