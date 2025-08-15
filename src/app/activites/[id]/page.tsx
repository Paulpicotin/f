'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Activity, ActivityDate, Registration } from '@/types';
import { getActivityById, getActivityDates, formatDate, formatTime } from '@/lib/data';
import RegistrationForm from '@/components/RegistrationForm';

export default function ActivityPage() {
  const params = useParams();
  const activityId = params.id as string;
  
  const [activity, setActivity] = useState<Activity | null>(null);
  const [activityDates, setActivityDates] = useState<ActivityDate[]>([]);
  const [selectedDate, setSelectedDate] = useState<ActivityDate | null>(null);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  useEffect(() => {
    const foundActivity = getActivityById(activityId);
    if (foundActivity) {
      setActivity(foundActivity);
      const dates = getActivityDates(activityId);
      setActivityDates(dates);
    }
  }, [activityId]);

  const handleRegistration = async (registration: Omit<Registration, 'id' | 'registrationDate'>) => {
    // Simuler l'envoi des données (ici on utiliserait une API)
    console.log('Inscription:', registration);
    
    // Simuler un délai
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mettre à jour les places disponibles
    if (selectedDate) {
      setActivityDates(prev => 
        prev.map(date => 
          date.id === selectedDate.id 
            ? { ...date, availableSpots: date.availableSpots - 1 }
            : date
        )
      );
    }
    
    setShowRegistrationForm(false);
    setRegistrationSuccess(true);
    setSelectedDate(null);
  };

  const handleRegisterClick = (date: ActivityDate) => {
    setSelectedDate(date);
    setShowRegistrationForm(true);
    setRegistrationSuccess(false);
  };

  if (!activity) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Activité non trouvée</h1>
          <Link href="/" className="text-green-600 hover:text-green-700">
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    );
  }

  const upcomingDates = activityDates.filter(date => 
    new Date(date.date) >= new Date(new Date().setHours(0, 0, 0, 0))
  );

  const categoryEmojis = {
    sport: '🧘‍♀️',
    language: '🇬🇧',
    music: '🎵',
    family: '👨‍👩‍👧‍👦',
    culture: '🌍',
    theater: '🎭'
  };

  if (showRegistrationForm && selectedDate) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <button
              onClick={() => setShowRegistrationForm(false)}
              className="flex items-center text-green-600 hover:text-green-700 transition-colors"
            >
              <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Retour à l&apos;activité
            </button>
          </div>
          <RegistrationForm
            activity={activity}
            activityDate={selectedDate}
            onSubmit={handleRegistration}
            onCancel={() => setShowRegistrationForm(false)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête de la page */}
      <div className="bg-gradient-to-br from-green-600 to-green-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-6xl mb-4">{categoryEmojis[activity.category]}</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{activity.name}</h1>
            <p className="text-xl text-green-100 mb-6">{activity.description}</p>
            
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {activity.requiresMembership && (
                <span className="bg-orange-500 text-white px-3 py-1 rounded-full">
                  Adhésion requise
                </span>
              )}
              {activity.price && (
                <span className="bg-white text-green-700 px-3 py-1 rounded-full font-medium">
                  {activity.price}€ par séance
                </span>
              )}
              {activity.maxParticipants && (
                <span className="bg-green-500 text-white px-3 py-1 rounded-full">
                  Max {activity.maxParticipants} participants
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Message de succès */}
      {registrationSuccess && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <svg className="h-5 w-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-green-800 font-medium">
                Votre inscription a été confirmée ! Vous recevrez un email de confirmation sous peu.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Contenu principal */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Navigation */}
        <div className="mb-8">
          <Link href="/" className="flex items-center text-green-600 hover:text-green-700 transition-colors">
            <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Retour à l&apos;accueil
          </Link>
        </div>

        {/* Prochaines dates */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Prochaines séances</h2>
          
          {upcomingDates.length > 0 ? (
            <div className="space-y-4">
              {upcomingDates.map(date => (
                <div key={date.id} className="border border-gray-200 rounded-lg p-4 hover:border-green-300 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex-1 mb-4 md:mb-0">
                      <div className="flex items-center space-x-4 text-gray-600">
                        <div className="flex items-center">
                          <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span className="font-medium">{formatDate(date.date)}</span>
                        </div>
                        <div className="flex items-center">
                          <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{formatTime(date.time)}</span>
                        </div>
                        <div className="flex items-center">
                          <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span>{date.location}</span>
                        </div>
                      </div>
                      <div className="mt-2">
                        <span className={`text-sm font-medium ${
                          date.availableSpots > 5 ? 'text-green-600' : 
                          date.availableSpots > 0 ? 'text-orange-600' : 'text-red-600'
                        }`}>
                          {date.availableSpots > 0 
                            ? `${date.availableSpots} places disponibles`
                            : 'Complet'
                          }
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleRegisterClick(date)}
                        disabled={date.availableSpots <= 0}
                        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                      >
                        {date.availableSpots > 0 ? 'S\'inscrire' : 'Complet'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">Aucune séance programmée pour le moment.</p>
          )}
        </div>

        {/* Informations complémentaires */}
        {activity.requiresMembership && (
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
            <h3 className="text-lg font-bold text-orange-800 mb-2">Adhésion requise</h3>
            <p className="text-orange-700 mb-4">
              Cette activité nécessite d&apos;être membre de l&apos;association. 
              Si vous n&apos;êtes pas encore adhérent, vous pouvez vous inscrire dès maintenant.
            </p>
            <Link 
              href="/adhesion"
              className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors inline-block"
            >
              Devenir membre
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
