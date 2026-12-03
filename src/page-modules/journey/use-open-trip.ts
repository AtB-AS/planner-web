import { swrPostFetcher } from '@atb/modules/api-browser';
import type { ExtendedTripPatternType } from '@atb/page-modules/assistant';
import { PageText, useTranslation } from '@atb/translations';
import { useRouter } from 'next/router';
import { useState } from 'react';

/**
 * Stores a trip from the trip search and opens its details page, which is
 * addressed by the ID of the stored trip.
 */
export function useOpenTrip() {
  const router = useRouter();
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setError] = useState<boolean>(false);

  async function openTrip(tripPattern: ExtendedTripPatternType) {
    setIsLoading(true);
    setError(false);
    try {
      const { tripId } = await swrPostFetcher(['/api/trip', { tripPattern }]);
      await router.push(`/trip/${tripId}`);
    } catch {
      setError(true);
    } finally {
      setIsLoading(false);
    }
  }

  return { openTrip, isLoading, isError };
}
