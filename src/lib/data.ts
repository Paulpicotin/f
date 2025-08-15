import { Activity, ActivityDate, Registration, Member } from '@/types';

export const activities: Activity[] = [
  {
    id: 'yoga',
    name: 'Yoga',
    description: 'Séances de yoga pour tous niveaux dans un cadre paisible.',
    requiresMembership: true,
    category: 'sport',
    dates: [],
    maxParticipants: 15,
    price: 12
  },
  {
    id: 'anglais',
    name: 'Cours d\'Anglais',
    description: 'Cours d\'anglais conversationnel pour adultes.',
    requiresMembership: true,
    category: 'language',
    dates: [],
    maxParticipants: 12,
    price: 15
  },
  {
    id: 'chorale',
    name: 'Chorale',
    description: 'Chorale communautaire ouverte à tous les niveaux.',
    requiresMembership: true,
    category: 'music',
    dates: [],
    maxParticipants: 20,
    price: 10
  },
  {
    id: 'atelier-parents-enfants',
    name: 'Atelier Parents-Enfants',
    description: 'Activités créatives et ludiques pour parents et enfants.',
    requiresMembership: false,
    category: 'family',
    dates: [],
    maxParticipants: 10,
    price: 8
  },
  {
    id: 'culture-du-monde',
    name: 'Journée Culture du Monde',
    description: 'Découverte des cultures du monde à travers la gastronomie et les traditions.',
    requiresMembership: false,
    category: 'culture',
    dates: [],
    maxParticipants: 50,
    price: 20
  },
  {
    id: 'theatre',
    name: 'Théâtre',
    description: 'Atelier de théâtre amateur pour découvrir les arts de la scène.',
    requiresMembership: false,
    category: 'theater',
    dates: [],
    maxParticipants: 15,
    price: 12
  }
];

export const activityDates: ActivityDate[] = [
  // Yoga - Tous les mardis
  {
    id: 'yoga-1',
    activityId: 'yoga',
    date: '2025-08-19',
    time: '18:30',
    location: 'Salle polyvalente',
    availableSpots: 15,
    registrations: []
  },
  {
    id: 'yoga-2',
    activityId: 'yoga',
    date: '2025-08-26',
    time: '18:30',
    location: 'Salle polyvalente',
    availableSpots: 15,
    registrations: []
  },
  // Anglais - Tous les jeudis
  {
    id: 'anglais-1',
    activityId: 'anglais',
    date: '2025-08-21',
    time: '19:00',
    location: 'Bibliothèque municipale',
    availableSpots: 12,
    registrations: []
  },
  {
    id: 'anglais-2',
    activityId: 'anglais',
    date: '2025-08-28',
    time: '19:00',
    location: 'Bibliothèque municipale',
    availableSpots: 12,
    registrations: []
  },
  // Chorale - Tous les vendredis
  {
    id: 'chorale-1',
    activityId: 'chorale',
    date: '2025-08-22',
    time: '20:00',
    location: 'Église Saint-Martin',
    availableSpots: 20,
    registrations: []
  },
  {
    id: 'chorale-2',
    activityId: 'chorale',
    date: '2025-08-29',
    time: '20:00',
    location: 'Église Saint-Martin',
    availableSpots: 20,
    registrations: []
  },
  // Atelier Parents-Enfants - Samedis
  {
    id: 'parents-enfants-1',
    activityId: 'atelier-parents-enfants',
    date: '2025-08-23',
    time: '10:00',
    location: 'Centre culturel',
    availableSpots: 10,
    registrations: []
  },
  {
    id: 'parents-enfants-2',
    activityId: 'atelier-parents-enfants',
    date: '2025-08-30',
    time: '10:00',
    location: 'Centre culturel',
    availableSpots: 10,
    registrations: []
  },
  // Culture du Monde - Événement spécial
  {
    id: 'culture-monde-1',
    activityId: 'culture-du-monde',
    date: '2025-09-07',
    time: '14:00',
    location: 'Place du village',
    availableSpots: 50,
    registrations: []
  },
  // Théâtre - Mercredis
  {
    id: 'theatre-1',
    activityId: 'theatre',
    date: '2025-08-20',
    time: '19:30',
    location: 'Salle des fêtes',
    availableSpots: 15,
    registrations: []
  },
  {
    id: 'theatre-2',
    activityId: 'theatre',
    date: '2025-08-27',
    time: '19:30',
    location: 'Salle des fêtes',
    availableSpots: 15,
    registrations: []
  }
];

// Données d'exemple pour les membres
export const members: Member[] = [
  {
    id: '1',
    name: 'Marie Dupont',
    email: 'marie.dupont@email.com',
    phone: '06 12 34 56 78',
    membershipNumber: 'FC2025001',
    membershipExpiry: '2025-12-31',
    isActive: true
  },
  {
    id: '2',
    name: 'Jean Martin',
    email: 'jean.martin@email.com',
    phone: '06 98 76 54 32',
    membershipNumber: 'FC2025002',
    membershipExpiry: '2025-12-31',
    isActive: true
  }
];

// Utilitaires
export const getActivityById = (id: string): Activity | undefined => {
  return activities.find(activity => activity.id === id);
};

export const getActivityDates = (activityId: string): ActivityDate[] => {
  return activityDates.filter(date => date.activityId === activityId);
};

export const isMemberValid = (membershipNumber: string): boolean => {
  const member = members.find(m => m.membershipNumber === membershipNumber);
  if (!member) return false;
  
  const today = new Date();
  const expiryDate = new Date(member.membershipExpiry);
  
  return member.isActive && expiryDate > today;
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const formatTime = (timeString: string): string => {
  return timeString;
};
