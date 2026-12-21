import {
  ExtendedTripPatternType,
  NonTransitTripData,
  TripQuery,
  FromToTripQuery,
  TripsType,
} from '../../types';
import { swrFetcher, swrPostFetcher } from '@atb/modules/api-browser';
import useSWR from 'swr';
import useSWRInfinite from 'swr/infinite';
import { createTripQuery, tripQueryToQueryString } from '../../utils';
import { useEffect } from 'react';
import { fromLocalTimeToCET } from '@atb/utils/date';
import { LineData } from '../../server/journey-planner/validators';
import useSWRImmutable from 'swr/immutable';

const MAX_NUMBER_OF_INITIAL_SEARCH_ATTEMPTS = 5;
const INITIAL_NUMBER_OF_WANTED_TRIP_PATTERNS = 5;

export type TripApiReturnType = TripsType['trip'];
export type NonTransitTripApiReturnType = NonTransitTripData;
export type LinesApiReturnType = LineData;

function createKeyGetterOfQuery(query: TripQuery) {
  return (pageIndex: number, previousPageData: TripApiReturnType) => {
    const cursorKey =
      query.searchMode === 'arriveBy' ? 'previousPageCursor' : 'nextPageCursor';

    if (previousPageData && !previousPageData[cursorKey]) return null;

    const queryString = tripQueryToQueryString(query);

    // first page, we don't have `previousPageData`
    if (pageIndex === 0) return `/api/assistant/trip?${queryString}`;

    return `/api/assistant/trip?cursor=${previousPageData[cursorKey]}&${queryString}`;
  };
}

export function useTripPatterns(
  tripQuery: FromToTripQuery,
  fallback?: TripApiReturnType,
) {
  const query = createTripQuery(
    tripQuery.searchTime.mode === 'now'
      ? tripQuery
      : {
          ...tripQuery,
          searchTime: {
            ...tripQuery.searchTime,
            dateTime: fromLocalTimeToCET(tripQuery.searchTime.dateTime),
          },
        },
  );
  const { data, error, isLoading, isValidating, size, setSize } =
    useSWRInfinite<TripApiReturnType>(
      createKeyGetterOfQuery(query),
      swrFetcher,
      {
        fallbackData: fallback ? [fallback] : undefined,
        persistSize: false,
        revalidateFirstPage: false,
        revalidateOnFocus: false,
        revalidateIfStale: false,
        revalidateOnReconnect: false,
      },
    );

  const numberOfTripPatterns = getTripPatternCount(data);

  useEffect(() => {
    if (isLoading || isValidating) {
      return;
    }
    if (size >= MAX_NUMBER_OF_INITIAL_SEARCH_ATTEMPTS) {
      return;
    }
    if (numberOfTripPatterns >= INITIAL_NUMBER_OF_WANTED_TRIP_PATTERNS) {
      return;
    }
    setSize(size + 1);
  }, [numberOfTripPatterns, size, setSize, isLoading, isValidating]);

  const cursorKey =
    query.searchMode === 'arriveBy' ? 'previousPageCursor' : 'nextPageCursor';
  const hasNextPage = Boolean(data?.[data.length - 1]?.[cursorKey]);
  // atb-bff already retries empty pages, so load more fetches a single page.
  const loadMore = hasNextPage ? () => setSize(size + 1) : undefined;
  const isLoadingMore = isValidating && size > (data?.length ?? 0);

  const isLoadingFirstTrip =
    isLoading ||
    (isValidating && !data?.some((page) => page.tripPatterns.length > 0));

  return {
    trips: data,
    isLoadingFirstTrip,
    isError: Boolean(error),
    loadMore,
    isLoadingMore,
    size,
    setSize,
  };
}

function getTripPatternCount(data: TripApiReturnType[] | undefined) {
  return data?.reduce((acc, curr) => acc + curr.tripPatterns.length, 0) ?? 0;
}

const TRIP_REFRESH_INTERVAL_MS = 30000;
const TRIP_REFRESH_DEDUPE_MS = 30000;

/**
 * Polls /api/assistant/refresh-trip with the given (original) trip pattern,
 * returning a refreshed version with up-to-date leg times, a trip-level
 * `status` ('valid' | 'stale') for data freshness, and `transferRisk` on the
 * legs at risk of being missed.
 *
 * The SWR key is based on the original pattern, which is stable across
 * refreshes, so polling does not churn the cache key.
 */
export function useRefreshedTripPattern(
  tripPattern: ExtendedTripPatternType,
  shouldFetch: boolean,
) {
  const { data, error, isLoading } = useSWR<ExtendedTripPatternType>(
    shouldFetch ? ['/api/assistant/refresh-trip', tripPattern] : null,
    swrPostFetcher,
    {
      refreshInterval: TRIP_REFRESH_INTERVAL_MS,
      dedupingInterval: TRIP_REFRESH_DEDUPE_MS,
      revalidateOnFocus: false,
      revalidateOnMount: false,
    },
  );

  return {
    refreshedTripPattern: data,
    isLoading,
    isError: Boolean(error),
  };
}

export function useNonTransitTrip(tripQuery: FromToTripQuery) {
  const query = createTripQuery(tripQuery);
  const queryString = tripQueryToQueryString(query);
  const { data, error, isLoading } =
    useSWRImmutable<NonTransitTripApiReturnType>(
      `/api/assistant/non-transit-trip?${queryString}`,
      swrFetcher,
    );

  return {
    nonTransitTrips: data,
    isLoading,
    isError: Boolean(error),
  };
}
