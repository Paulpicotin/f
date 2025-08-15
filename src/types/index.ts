export interface Activity {
  id: string;
  name: string;
  description: string;
  requiresMembership: boolean;
  category: 'sport' | 'language' | 'music' | 'family' | 'culture' | 'theater';
  dates: ActivityDate[];
  maxParticipants?: number;
  price?: number;
}

export interface ActivityDate {
  id: string;
  activityId: string;
  date: string;
  time: string;
  location: string;
  availableSpots: number;
  registrations: Registration[];
}

export interface Registration {
  id: string;
  activityDateId: string;
  participantName: string;
  participantEmail: string;
  participantPhone: string;
  isMember: boolean;
  membershipNumber?: string;
  registrationDate: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  additionalInfo?: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  membershipNumber: string;
  membershipExpiry: string;
  isActive: boolean;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  activity: Activity;
  availableSpots: number;
}
