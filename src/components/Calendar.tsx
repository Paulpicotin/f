'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { activities, activityDates, formatDate, formatTime } from '@/lib/data';
import { CalendarEvent } from '@/types';

export default function Calendar() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  useEffect(() => {
    // Créer les événements du calendrier à partir des données
    const calendarEvents: CalendarEvent[] = activityDates
      .map(date => {
        const activity = activities.find(a => a.id === date.activityId);
        if (!activity) return null;
        
        return {
          id: date.id,
          title: activity.name,
          date: date.date,
          time: date.time,
          activity,
          availableSpots: date.availableSpots
        };
      })
      .filter((event): event is CalendarEvent => event !== null)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    setEvents(calendarEvents);
  }, []);

  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];

  const getEventsForDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return events.filter(event => event.date === dateString);
  };

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    const firstDay = new Date(year, month, 1).getDay();
    return firstDay === 0 ? 6 : firstDay - 1; // Lundi = 0
  };

  const renderCalendarGrid = () => {
    const daysInMonth = getDaysInMonth(selectedMonth, selectedYear);
    const firstDay = getFirstDayOfMonth(selectedMonth, selectedYear);
    const days = [];

    // Jours vides du début du mois
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-24 border border-gray-200"></div>);
    }

    // Jours du mois
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(selectedYear, selectedMonth, day);
      const dayEvents = getEventsForDate(date);
      const isToday = date.toDateString() === new Date().toDateString();
      const isPast = date < new Date(new Date().setHours(0, 0, 0, 0));

      days.push(
        <div key={day} className={`h-24 border border-gray-200 p-1 ${isToday ? 'bg-blue-50' : ''} ${isPast ? 'bg-gray-50' : ''}`}>
          <div className={`text-sm font-medium ${isToday ? 'text-blue-600' : ''}`}>
            {day}
          </div>
          <div className="space-y-1">
            {dayEvents.slice(0, 2).map(event => (
              <Link
                key={event.id}
                href={`/activites/${event.activity.id}`}
                className="block text-xs p-1 rounded bg-green-100 text-green-800 hover:bg-green-200 transition-colors truncate"
                title={`${event.title} - ${event.time}`}
              >
                {event.time} {event.title}
              </Link>
            ))}
            {dayEvents.length > 2 && (
              <div className="text-xs text-gray-500">+{dayEvents.length - 2} autres</div>
            )}
          </div>
        </div>
      );
    }

    return days;
  };

  const nextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear(selectedYear + 1);
    } else {
      setSelectedMonth(selectedMonth + 1);
    }
  };

  const prevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear(selectedYear - 1);
    } else {
      setSelectedMonth(selectedMonth - 1);
    }
  };

  // Prochains événements (liste)
  const upcomingEvents = events
    .filter(event => new Date(event.date) >= new Date())
    .slice(0, 5);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Calendrier */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {monthNames[selectedMonth]} {selectedYear}
            </h2>
            <div className="flex space-x-2">
              <button
                onClick={prevMonth}
                className="p-2 rounded-md bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextMonth}
                className="p-2 rounded-md bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* En-têtes des jours */}
          <div className="grid grid-cols-7 gap-0 mb-2">
            {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(day => (
              <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
                {day}
              </div>
            ))}
          </div>

          {/* Grille du calendrier */}
          <div className="grid grid-cols-7 gap-0">
            {renderCalendarGrid()}
          </div>
        </div>
      </div>

      {/* Liste des prochains événements */}
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Prochaines activités</h3>
          <div className="space-y-4">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map(event => (
                <Link
                  key={event.id}
                  href={`/activites/${event.activity.id}`}
                  className="block p-4 rounded-lg border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-colors"
                >
                  <div className="font-medium text-gray-900">{event.title}</div>
                  <div className="text-sm text-gray-600 mt-1">
                    {formatDate(event.date)}
                  </div>
                  <div className="text-sm text-gray-600">
                    {formatTime(event.time)}
                  </div>
                  <div className="text-sm text-green-600 mt-2">
                    {event.availableSpots} places disponibles
                  </div>
                  {event.activity.requiresMembership && (
                    <div className="text-xs text-orange-600 mt-1">
                      Adhésion requise
                    </div>
                  )}
                </Link>
              ))
            ) : (
              <p className="text-gray-500 text-sm">Aucune activité prévue pour le moment.</p>
            )}
          </div>
        </div>

        {/* Légende */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Légende</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-100 rounded"></div>
              <span>Activités programmées</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-50 rounded border border-blue-200"></div>
              <span>Aujourd&apos;hui</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-50 rounded"></div>
              <span>Dates passées</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
