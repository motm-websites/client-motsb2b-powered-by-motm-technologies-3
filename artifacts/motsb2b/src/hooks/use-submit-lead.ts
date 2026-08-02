import { useState } from 'react';
import { PROJECT_ID } from '@/config/site';

export interface LeadFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  industry?: string;
  message?: string;
}

export function useSubmitLead() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitLead = async (data: LeadFormData) => {
    setIsSubmitting(true);
    setIsSuccess(false);
    setError(null);

    try {
      const response = await fetch('https://studio.b2botix.ai/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projectId: PROJECT_ID,
          name: data.name,
          email: data.email,
          phone: data.phone,
          company: data.company,
          message: [
            data.industry ? `Industry: ${data.industry}` : '',
            data.message ? `Message: ${data.message}` : ''
          ].filter(Boolean).join('\n\n')
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit lead');
      }

      setIsSuccess(true);
      return true;
    } catch (err: any) {
      console.error('Lead submission error:', err);
      setError('Something went wrong — please try again or contact us directly');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return { submitLead, isSubmitting, isSuccess, error, setIsSuccess };
}
