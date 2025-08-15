'use client';

import Link from 'next/link';
import { useState } from 'react';
import { activities } from '@/lib/data';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-green-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo et nom */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-green-700 font-bold text-sm">FC</span>
              </div>
              <span className="font-bold text-xl">Famille et Culture</span>
            </Link>
          </div>

          {/* Menu desktop */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link 
                href="/" 
                className="hover:bg-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Accueil
              </Link>
              
              {/* Menu déroulant des activités */}
              <div className="relative group">
                <button className="hover:bg-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors group-hover:bg-green-600">
                  Activités
                  <svg className="ml-1 h-4 w-4 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                <div className="absolute left-0 mt-2 w-64 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="py-1">
                    {activities.map((activity) => (
                      <Link
                        key={activity.id}
                        href={`/activites/${activity.id}`}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors"
                      >
                        <div className="flex-1">
                          <div className="font-medium">{activity.name}</div>
                          {activity.requiresMembership && (
                            <div className="text-xs text-green-600">Adhésion requise</div>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link 
                href="/adhesion" 
                className="hover:bg-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Adhésion
              </Link>
              
              <Link 
                href="/contact" 
                className="hover:bg-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Menu mobile */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="hover:bg-green-600 p-2 rounded-md transition-colors"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Menu mobile déroulant */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-green-600">
              <Link 
                href="/" 
                className="block hover:bg-green-600 px-3 py-2 rounded-md text-base font-medium transition-colors"
              >
                Accueil
              </Link>
              
              <div className="space-y-1">
                <div className="px-3 py-2 text-base font-medium text-green-200">Activités</div>
                {activities.map((activity) => (
                  <Link
                    key={activity.id}
                    href={`/activites/${activity.id}`}
                    className="block hover:bg-green-600 px-6 py-2 rounded-md text-sm transition-colors"
                  >
                    {activity.name}
                    {activity.requiresMembership && (
                      <span className="ml-2 text-xs text-green-300">(Adhésion requise)</span>
                    )}
                  </Link>
                ))}
              </div>
              
              <Link 
                href="/adhesion" 
                className="block hover:bg-green-600 px-3 py-2 rounded-md text-base font-medium transition-colors"
              >
                Adhésion
              </Link>
              
              <Link 
                href="/contact" 
                className="block hover:bg-green-600 px-3 py-2 rounded-md text-base font-medium transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
