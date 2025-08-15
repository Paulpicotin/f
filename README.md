# Famille et Culture en Ruralité

Site web officiel de l'association "Famille et Culture en Ruralité" proposant un système d'inscription en ligne aux activités culturelles et de bien-être.

## 🎯 Fonctionnalités

### Page d'accueil
- Présentation de l'association
- Calendrier interactif des activités à venir
- Aperçu de toutes les activités proposées
- Section d'appel à l'action pour l'adhésion

### Activités proposées
- **Yoga** - Séances de bien-être (adhésion requise)
- **Cours d'Anglais** - Apprentissage conversationnel (adhésion requise)
- **Chorale** - Chant communautaire (adhésion requise)
- **Atelier Parents-Enfants** - Activités familiales créatives
- **Journée Culture du Monde** - Découverte culturelle et gastronomique
- **Théâtre** - Atelier d'arts de la scène

### Système d'inscription
- Formulaires d'inscription en ligne pour chaque activité
- Vérification automatique de l'adhésion pour les activités réservées aux membres
- Gestion des places disponibles
- Confirmation d'inscription

### Gestion des adhésions
- Page dédiée aux adhésions (individuelle et familiale)
- Informations sur les avantages et tarifs
- Processus d'adhésion détaillé

### Contact
- Formulaire de contact interactif
- Coordonnées complètes de l'association
- Horaires d'ouverture
- Informations de localisation

## 🛠️ Technologies utilisées

- **Next.js 15** - Framework React avec App Router
- **TypeScript** - Typage statique pour une meilleure maintenabilité
- **Tailwind CSS** - Framework CSS utilitaire pour le design
- **React Hooks** - Gestion de l'état des composants

## 📁 Structure du projet

```
src/
├── app/                    # Pages de l'application (App Router)
│   ├── page.tsx           # Page d'accueil
│   ├── layout.tsx         # Layout principal avec navigation
│   ├── activites/
│   │   └── [id]/page.tsx  # Pages dynamiques des activités
│   ├── adhesion/page.tsx  # Page d'adhésion
│   └── contact/page.tsx   # Page de contact
├── components/            # Composants réutilisables
│   ├── Calendar.tsx       # Calendrier des activités
│   ├── Navigation.tsx     # Menu de navigation
│   └── RegistrationForm.tsx # Formulaire d'inscription
├── lib/
│   └── data.ts           # Données et utilitaires
└── types/
    └── index.ts          # Types TypeScript
```

## 🚀 Installation et lancement

1. **Cloner le projet**
   ```bash
   git clone [url-du-projet]
   cd famille-et-culture
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

4. **Ouvrir dans le navigateur**
   ```
   http://localhost:3000
   ```

## 📋 Scripts disponibles

- `npm run dev` - Lance le serveur de développement
- `npm run build` - Compile l'application pour la production
- `npm start` - Lance l'application compilée
- `npm run lint` - Vérifie le code avec ESLint

## 🎨 Personnalisation

### Couleurs
Le site utilise une palette de couleurs verte pour refléter l'aspect naturel et rural :
- Vert principal : `green-600` (#059669)
- Vert foncé : `green-700` (#047857)
- Vert clair : `green-50` (#ecfdf5)

### Données
Les activités et leurs dates sont configurées dans `src/lib/data.ts`. Vous pouvez :
- Ajouter de nouvelles activités
- Modifier les dates et horaires
- Ajuster les prix et conditions d'adhésion

### Styles
Le design utilise Tailwind CSS pour une personnalisation facile. Les styles peuvent être modifiés directement dans les composants.

## 📱 Responsive Design

Le site est entièrement responsive et s'adapte aux :
- Ordinateurs de bureau
- Tablettes
- Smartphones

## 🔒 Sécurité et Données

### Gestion des données
- Les données sont actuellement stockées en mémoire pour la démonstration
- Pour la production, intégrer une base de données (PostgreSQL, MongoDB, etc.)
- Implémenter l'authentification et l'autorisation

### Fonctionnalités à développer
- Base de données persistante
- Système d'authentification
- Paiement en ligne
- Notifications par email
- Dashboard administrateur

## 🤝 Contribution

1. Fork le projet
2. Créer une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Commiter vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Pusher vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📞 Support

Pour toute question ou problème :
- Email : contact@famille-culture-ruralite.fr
- Téléphone : 05 12 34 56 78

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

---

**Famille et Culture en Ruralité** - Développement culturel et bien-être au cœur de la campagne 🌿
