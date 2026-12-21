import {
  ApplicationError,
  composeClientFactories,
  createExternalClient,
  createWithExternalClientDecorator,
  createWithExternalClientDecoratorForHttpHandlers,
  HttpRequester,
} from '@atb/modules/api-server';
import {
  type BffTripPattern,
  createBffTripApi,
} from '@atb/page-modules/bff/server/trips';
import { getEnv } from '@atb/utils/env.ts';

type JourneyServiceApi = {
  saveTrip(tripPattern: BffTripPattern): Promise<string>;
  getTrip(tripId: string): Promise<BffTripPattern | undefined>;
};

function createJourneyServiceApi(
  request: HttpRequester<'http-journey'>,
): JourneyServiceApi {
  return {
    async saveTrip({ signature, ...tripPattern }) {
      const result = await request('/trip', {
        method: 'POST',
        body: JSON.stringify({ tripPattern, signature }),
      });
      return (await result.json()).tripId;
    },
    async getTrip(tripId) {
      try {
        const result = await request(`/trip/${tripId}`);
        return (await result.json()).tripPattern;
      } catch (e) {
        if (e instanceof ApplicationError && e.status === 404) return;
        throw e;
      }
    },
  };
}

// Mirrors the journey service in memory for development, and stores trips in
// memory on the server. They are lost on a restart.
function createInMemoryJourneyServiceApi(): JourneyServiceApi {
  const store = globalThis as { devTrips?: Map<string, BffTripPattern> };
  const trips = (store.devTrips ??= new Map());
  return {
    async saveTrip(tripPattern) {
      const tripId = crypto.randomUUID();
      trips.set(tripId, tripPattern);
      return tripId;
    },
    async getTrip(tripId) {
      return trips.get(tripId);
    },
  };
}

const useInMemoryJourneyService =
  getEnv() === 'dev' && !process.env.JOURNEY_BASE_URL;

const composed = composeClientFactories(
  createExternalClient('http-bff', createBffTripApi),
  createExternalClient(
    'http-journey',
    useInMemoryJourneyService
      ? createInMemoryJourneyServiceApi
      : createJourneyServiceApi,
  ),
);
export const withTripClient = createWithExternalClientDecorator(composed);
export const handlerWithTripClient =
  createWithExternalClientDecoratorForHttpHandlers(composed);
