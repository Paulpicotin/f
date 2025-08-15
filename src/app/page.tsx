import Calendar from '@/components/Calendar';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-green-600 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Famille et Culture
              <span className="block text-2xl md:text-3xl font-normal mt-2 text-green-100">
                en Ruralité
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-3xl mx-auto">
              Découvrez nos activités culturelles et de bien-être au cœur de la campagne.
              Yoga, musique, théâtre, langues... il y en a pour tous les goûts !
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#calendrier"
                className="bg-white text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
              >
                Voir le calendrier
              </a>
              <a
                href="/adhesion"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-700 transition-colors"
              >
                Devenir membre
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Section des activités en bref */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Activités</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Une variété d&apos;activités pour tous les âges et tous les goûts, 
            dans un esprit convivial et familial.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Yoga */}
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-3xl mb-4">🧘‍♀️</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Yoga</h3>
            <p className="text-gray-600 mb-4">
              Séances de yoga pour tous niveaux dans un cadre paisible et ressourçant.
            </p>
            <div className="text-sm text-orange-600 mb-2">Adhésion requise</div>
            <a href="/activites/yoga" className="text-green-600 hover:text-green-700 font-medium">
              En savoir plus →
            </a>
          </div>

          {/* Anglais */}
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-3xl mb-4">🇬🇧</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Cours d&apos;Anglais</h3>
            <p className="text-gray-600 mb-4">
              Apprenez l&apos;anglais de manière conviviale avec nos cours conversationnels.
            </p>
            <div className="text-sm text-orange-600 mb-2">Adhésion requise</div>
            <a href="/activites/anglais" className="text-green-600 hover:text-green-700 font-medium">
              En savoir plus →
            </a>
          </div>

          {/* Chorale */}
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-3xl mb-4">🎵</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Chorale</h3>
            <p className="text-gray-600 mb-4">
              Rejoignez notre chorale communautaire et partagez le plaisir du chant.
            </p>
            <div className="text-sm text-orange-600 mb-2">Adhésion requise</div>
            <a href="/activites/chorale" className="text-green-600 hover:text-green-700 font-medium">
              En savoir plus →
            </a>
          </div>

          {/* Atelier Parents-Enfants */}
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-3xl mb-4">👨‍👩‍👧‍👦</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Atelier Parents-Enfants</h3>
            <p className="text-gray-600 mb-4">
              Activités créatives et ludiques à partager en famille.
            </p>
            <div className="text-sm text-green-600 mb-2">Ouvert à tous</div>
            <a href="/activites/atelier-parents-enfants" className="text-green-600 hover:text-green-700 font-medium">
              En savoir plus →
            </a>
          </div>

          {/* Culture du Monde */}
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-3xl mb-4">🌍</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Journée Culture du Monde</h3>
            <p className="text-gray-600 mb-4">
              Découvrez les cultures du monde à travers la gastronomie et les traditions.
            </p>
            <div className="text-sm text-green-600 mb-2">Ouvert à tous</div>
            <a href="/activites/culture-du-monde" className="text-green-600 hover:text-green-700 font-medium">
              En savoir plus →
            </a>
          </div>

          {/* Théâtre */}
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-3xl mb-4">🎭</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Théâtre</h3>
            <p className="text-gray-600 mb-4">
              Atelier de théâtre amateur pour découvrir les arts de la scène.
            </p>
            <div className="text-sm text-green-600 mb-2">Ouvert à tous</div>
            <a href="/activites/theatre" className="text-green-600 hover:text-green-700 font-medium">
              En savoir plus →
            </a>
          </div>
        </div>
      </div>

      {/* Section calendrier */}
      <div id="calendrier" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Calendrier des Activités</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Consultez notre calendrier pour ne manquer aucune de nos activités.
              Cliquez sur une activité pour vous inscrire !
            </p>
          </div>
          <Calendar />
        </div>
      </div>

      {/* Section CTA */}
      <div className="bg-green-700 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Rejoignez-nous !</h2>
          <p className="text-xl text-green-100 mb-8">
            Devenez membre de notre association pour accéder à toutes nos activités 
            et bénéficier de tarifs préférentiels.
          </p>
          <a
            href="/adhesion"
            className="bg-white text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors inline-block"
          >
            Adhérer maintenant
          </a>
        </div>
      </div>
    </div>
  );
}
