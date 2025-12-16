import { useState } from 'react';
import { Shield, CheckCircle, AlertCircle, Loader } from 'lucide-react';

export default function AdminSetupPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const createAdmin = async () => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/auth/init-admin', {
        method: 'POST'
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create admin');
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-white/20 rounded-lg">
                <Shield size={32} />
              </div>
              <div>
                <h1 className="text-3xl font-bold">ACREAS Setup</h1>
                <p className="text-blue-100">Initialize your admin account</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {!result && !error && (
              <div className="space-y-6">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex gap-3">
                    <AlertCircle className="text-yellow-600 flex-shrink-0" size={20} />
                    <div className="text-sm text-yellow-800">
                      <p className="font-semibold mb-2">Before you continue:</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Make sure your MongoDB is connected</li>
                        <li>This will create a default admin account</li>
                        <li>You should delete the setup API route after using it</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <button
                  onClick={createAdmin}
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader className="animate-spin" size={20} />
                      Creating Admin Account...
                    </>
                  ) : (
                    'Create Default Admin Account'
                  )}
                </button>
              </div>
            )}

            {/* Success Result */}
            {result && (
              <div className="space-y-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={24} />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-green-900 mb-2">
                        Admin Account Created Successfully!
                      </h3>
                      <p className="text-sm text-green-700 mb-4">
                        {result.message}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Credentials Card */}
                <div className="bg-gray-50 border-2 border-gray-300 rounded-lg p-6">
                  <h4 className="font-semibold text-gray-900 mb-4 text-lg">
                    🔐 Login Credentials
                  </h4>
                  <div className="space-y-3 bg-white rounded-lg p-4 border border-gray-200">
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase">Email</label>
                      <div className="text-lg font-mono bg-gray-50 px-3 py-2 rounded mt-1 border border-gray-200">
                        {result.credentials.email}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase">Password</label>
                      <div className="text-lg font-mono bg-gray-50 px-3 py-2 rounded mt-1 border border-gray-200">
                        {result.credentials.password}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Security Warning */}
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex gap-3">
                    <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
                    <div className="text-sm text-red-800">
                      <p className="font-semibold mb-2">⚠️ IMPORTANT SECURITY STEPS:</p>
                      <ol className="list-decimal list-inside space-y-1">
                        <li>Change this password immediately after first login</li>
                        <li>Delete the file: <code className="bg-red-100 px-1 rounded">app/api/auth/init-admin/route.ts</code></li>
                        <li>Never commit these credentials to version control</li>
                      </ol>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <a
                    href="/admin/login"
                    className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition text-center"
                  >
                    Go to Login Page
                  </a>
                  <button
                    onClick={() => {
                      setResult(null);
                      setError('');
                    }}
                    className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
                  >
                    Reset
                  </button>
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="space-y-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex gap-3">
                    <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
                    <div>
                      <h3 className="font-semibold text-red-900 mb-1">Error</h3>
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setError('');
                    setResult(null);
                  }}
                  className="w-full py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>This is a one-time setup process for ACREAS Admin</p>
        </div>
      </div>
    </div>
  );
}