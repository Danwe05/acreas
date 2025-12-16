'use client';

import { useState } from 'react';

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPagesOpen, setIsPagesOpen] = useState(false);

  return (
    <nav className="bg-gray-900 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-center items-center py-4">
          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 rounded p-2"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <a
              href="/"
              className="text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300 font-medium"
            >
              Accueil
            </a>
            <a
              href="/about"
              className="text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300 font-medium"
            >
              À Propos
            </a>
            <a
              href="/service"
              className="text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300 font-medium"
            >
              Services
            </a>
            <a
              href="/team"
              className="text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300 font-medium"
            >
              Équipe
            </a>
            <a
              href="/projects"
              className="text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300 font-medium"
            >
              Projets
            </a>

            {/* Pages Dropdown */}
            <div className="relative group">
              <button
                className="text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300 font-medium flex items-center"
                onMouseEnter={() => setIsPagesOpen(true)}
                onMouseLeave={() => setIsPagesOpen(false)}
              >
                Pages
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Dropdown Menu */}
              <div
                className={`absolute left-0 mt-0 w-48 bg-white rounded-md shadow-lg z-50 transition-all duration-200 ${isPagesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                  }`}
                onMouseEnter={() => setIsPagesOpen(true)}
                onMouseLeave={() => setIsPagesOpen(false)}
              >
                <a
                  href="/blog"
                  className="block px-4 py-3 text-gray-700 hover:bg-yellow-500 hover:text-white transition-colors"
                >
                  Blog
                </a>
                <a
                  href="/single"
                  className="block px-4 py-3 text-gray-700 hover:bg-yellow-500 hover:text-white transition-colors"
                >
                  Détails
                </a>
                <a
                  href="/faq"
                  className="block px-4 py-3 text-gray-700 hover:bg-yellow-500 hover:text-white transition-colors"
                >
                  FAQ
                </a>
              </div>
            </div>

            <a
              href="/contact"
              className="text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300 font-medium"
            >
              Contact
            </a>

            {/* Get A Quote Button */}
            <a
              href="/contact"
              className="ml-4 bg-yellow-500 text-gray-900 px-6 py-2 rounded font-bold hover:bg-yellow-400 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Devis Gratuit
            </a>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-screen pb-4' : 'max-h-0'
            }`}
        >
          <div className="flex flex-col space-y-2">
            <a
              href="/"
              className="text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300"
              onClick={() => setIsOpen(false)}
            >
              Accueil
            </a>
            <a
              href="/about"
              className="text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300"
              onClick={() => setIsOpen(false)}
            >
              À Propos
            </a>
            <a
              href="/service"
              className="text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300"
              onClick={() => setIsOpen(false)}
            >
              Services
            </a>
            <a
              href="/team"
              className="text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300"
              onClick={() => setIsOpen(false)}
            >
              Équipe
            </a>
            <a
              href="/projects"
              className="text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300"
              onClick={() => setIsOpen(false)}
            >
              Projets
            </a>

            {/* Pages Dropdown Mobile */}
            <div>
              <button
                onClick={() => setIsPagesOpen(!isPagesOpen)}
                className="w-full text-left text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300 flex items-center justify-between"
              >
                Pages
                <svg
                  className={`w-4 h-4 transition-transform ${isPagesOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {isPagesOpen && (
                <div className="pl-4 mt-2 space-y-2">
                  <a
                    href="/blog"
                    className="block text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300"
                    onClick={() => setIsOpen(false)}
                  >
                    Blog
                  </a>
                  <a
                    href="/single"
                    className="block text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300"
                    onClick={() => setIsOpen(false)}
                  >
                    Détails
                  </a>
                  <a
                    href="/faq"
                    className="block text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300"
                    onClick={() => setIsOpen(false)}
                  >
                    FAQ
                  </a>
                </div>
              )}
            </div>

            <a
              href="/contact"
              className="text-white px-4 py-2 rounded hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>

            {/* Get A Quote Button Mobile */}
            <a
              href="/contact"
              className="bg-yellow-500 text-gray-900 px-4 py-2 rounded font-bold hover:bg-yellow-400 transition-all duration-300 text-center"
              onClick={() => setIsOpen(false)}
            >
              Devis Gratuit
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}