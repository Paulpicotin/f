'use client';

import { useState } from 'react';
import { Activity, ActivityDate, Registration } from '@/types';
import { isMemberValid, formatDate, formatTime } from '@/lib/data';

interface RegistrationFormProps {
  activity: Activity;
  activityDate: ActivityDate;
  onSubmit: (registration: Omit<Registration, 'id' | 'registrationDate'>) => void;
  onCancel: () => void;
}

export default function RegistrationForm({ 
  activity, 
  activityDate, 
  onSubmit, 
  onCancel 
}: RegistrationFormProps) {
  const [formData, setFormData] = useState({
    participantName: '',
    participantEmail: '',
    participantPhone: '',
    membershipNumber: '',
    additionalInfo: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validation des champs requis
    if (!formData.participantName.trim()) {
      newErrors.participantName = 'Le nom est requis';
    }

    if (!formData.participantEmail.trim()) {
      newErrors.participantEmail = 'L\'email est requis';
    } else if (!/\S+@\S+\.\S+/.test(formData.participantEmail)) {
      newErrors.participantEmail = 'Format d\'email invalide';
    }

    if (!formData.participantPhone.trim()) {
      newErrors.participantPhone = 'Le téléphone est requis';
    } else if (!/^[0-9\s\-\+\.]{10,}$/.test(formData.participantPhone.replace(/\s/g, ''))) {
      newErrors.participantPhone = 'Format de téléphone invalide';
    }

    // Validation de l'adhésion si requise
    if (activity.requiresMembership) {
      if (!formData.membershipNumber.trim()) {
        newErrors.membershipNumber = 'Le numéro d\'adhésion est requis pour cette activité';
      } else if (!isMemberValid(formData.membershipNumber)) {
        newErrors.membershipNumber = 'Numéro d\'adhésion invalide ou expiré';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      const registration: Omit<Registration, 'id' | 'registrationDate'> = {
        activityDateId: activityDate.id,
        participantName: formData.participantName.trim(),
        participantEmail: formData.participantEmail.trim(),
        participantPhone: formData.participantPhone.trim(),
        isMember: activity.requiresMembership,
        membershipNumber: activity.requiresMembership ? formData.membershipNumber.trim() : undefined,
        status: 'confirmed',
        additionalInfo: formData.additionalInfo.trim() || undefined
      };

      await onSubmit(registration);
    } catch (error) {
      console.error('Erreur lors de l\'inscription:', error);
      setErrors({ submit: 'Une erreur est survenue lors de l\'inscription' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Supprimer l'erreur du champ modifié
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Inscription - {activity.name}
        </h2>
        <div className="text-gray-600">
          <p className="mb-1">📅 {formatDate(activityDate.date)}</p>
          <p className="mb-1">⏰ {formatTime(activityDate.time)}</p>
          <p className="mb-1">📍 {activityDate.location}</p>
          {activity.price && (
            <p className="mb-1">💰 {activity.price}€</p>
          )}
          <p className="text-green-600">
            {activityDate.availableSpots} places disponibles
          </p>
        </div>
        
        {activity.requiresMembership && (
          <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
            <p className="text-orange-800 text-sm">
              ⚠️ Cette activité nécessite une adhésion à l&apos;association.
              Votre numéro d&apos;adhésion sera vérifié.
            </p>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nom complet */}
        <div>
          <label htmlFor="participantName" className="block text-sm font-medium text-gray-700 mb-2">
            Nom complet *
          </label>
          <input
            type="text"
            id="participantName"
            value={formData.participantName}
            onChange={(e) => handleInputChange('participantName', e.target.value)}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
              errors.participantName ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder="Votre nom et prénom"
          />
          {errors.participantName && (
            <p className="mt-1 text-sm text-red-600">{errors.participantName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="participantEmail" className="block text-sm font-medium text-gray-700 mb-2">
            Email *
          </label>
          <input
            type="email"
            id="participantEmail"
            value={formData.participantEmail}
            onChange={(e) => handleInputChange('participantEmail', e.target.value)}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
              errors.participantEmail ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder="votre.email@exemple.com"
          />
          {errors.participantEmail && (
            <p className="mt-1 text-sm text-red-600">{errors.participantEmail}</p>
          )}
        </div>

        {/* Téléphone */}
        <div>
          <label htmlFor="participantPhone" className="block text-sm font-medium text-gray-700 mb-2">
            Téléphone *
          </label>
          <input
            type="tel"
            id="participantPhone"
            value={formData.participantPhone}
            onChange={(e) => handleInputChange('participantPhone', e.target.value)}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
              errors.participantPhone ? 'border-red-300' : 'border-gray-300'
            }`}
            placeholder="06 12 34 56 78"
          />
          {errors.participantPhone && (
            <p className="mt-1 text-sm text-red-600">{errors.participantPhone}</p>
          )}
        </div>

        {/* Numéro d'adhésion (si requis) */}
        {activity.requiresMembership && (
          <div>
            <label htmlFor="membershipNumber" className="block text-sm font-medium text-gray-700 mb-2">
              Numéro d&apos;adhésion *
            </label>
            <input
              type="text"
              id="membershipNumber"
              value={formData.membershipNumber}
              onChange={(e) => handleInputChange('membershipNumber', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.membershipNumber ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="FC2025XXX"
            />
            {errors.membershipNumber && (
              <p className="mt-1 text-sm text-red-600">{errors.membershipNumber}</p>
            )}
            <p className="mt-1 text-sm text-gray-600">
              Vous trouverez votre numéro d&apos;adhésion sur votre carte de membre.
            </p>
          </div>
        )}

        {/* Informations complémentaires */}
        <div>
          <label htmlFor="additionalInfo" className="block text-sm font-medium text-gray-700 mb-2">
            Informations complémentaires
          </label>
          <textarea
            id="additionalInfo"
            rows={3}
            value={formData.additionalInfo}
            onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholder="Allergies, besoins spéciaux, questions..."
          />
        </div>

        {/* Erreur générale */}
        {errors.submit && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 text-sm">{errors.submit}</p>
          </div>
        )}

        {/* Boutons */}
        <div className="flex space-x-4 pt-6">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={isSubmitting || activityDate.availableSpots <= 0}
            className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? 'Inscription en cours...' : 'Confirmer l\'inscription'}
          </button>
        </div>
      </form>
    </div>
  );
}
