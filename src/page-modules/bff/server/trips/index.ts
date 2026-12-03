import { HttpRequester } from '@atb/modules/api-server';
import type { GeocoderFeature } from '@atb/modules/geocoder';
import { getOrgData } from '@atb/modules/org-data';
import { Notice as GraphQlNotice } from '@atb/modules/graphql-types';
import { filterNotices } from '@atb/modules/situations-and-notices';
import { NoticeFragment } from '@atb/modules/situations-and-notices/journey-gql/notice.generated';
import { mapToMapLegs, MapLegType } from '@atb/components/map';
import {
  Mode,
  StreetMode,
} from '@atb/modules/graphql-types/journeyplanner-types_v3.generated.ts';
import type {
  ExtendedLegType,
  ExtendedTripPatternType,
  FromToTripQuery,
  NonTransitTripData,
  NonTransitTripInput,
  TripInput,
  TripsType,
} from '@atb/page-modules/assistant/types';
import {
  addAssistantTripToCache,
  getAssistantTripIfCached,
} from './trip-cache';

const { journeyApiConfigurations } = getOrgData();

const DEFAULT_JOURNEY_CONFIG = {
  numTripPatterns: 5, // The maximum number of trip patterns to return.
  waitReluctance: journeyApiConfigurations.waitReluctance ?? 1, // Setting this to a value lower than 1 indicates that waiting is better than staying on a vehicle.
  walkReluctance: journeyApiConfigurations.walkingReluctance ?? 4, // This is the main parameter to use for limiting walking.
  transferPenalty: journeyApiConfigurations.transferPenalty ?? 10, // An extra penalty added on transfers (i.e. all boardings except the first one)
};

/**
 * A trip pattern in the format atb-bff returns and the journey service stores.
 */
export type BffTripPattern = Omit<ExtendedTripPatternType, 'legs'> & {
  legs: Omit<ExtendedLegType, 'mapLegs' | 'notices'>[];
};

export type BffTripApi = {
  trip(input: TripInput): Promise<TripsType>;
  nonTransitTrips(input: NonTransitTripInput): Promise<NonTransitTripData>;
  refreshSingleTrip(
    tripPattern: ExtendedTripPatternType,
  ): Promise<ExtendedTripPatternType>;
};

export function createBffTripApi(
  request: HttpRequester<'http-bff'>,
): BffTripApi {
  return {
    async trip(input) {
      const potential = getAssistantTripIfCached(input as FromToTripQuery);

      if (potential) return potential;

      const result = await request('/v2/trips', {
        method: 'POST',
        body: JSON.stringify({
          from: toLocation(input.from),
          to: toLocation(input.to),
          arriveBy: input.searchTime.mode === 'arriveBy',
          when: getSearchDate(input),
          cursor: input.cursor ?? undefined,
          modes: {
            accessMode: StreetMode.Foot,
            egressMode: StreetMode.Foot,
            transportModes: input.transportModes ?? [],
          },
          walkSpeed: input.walkSpeed,
          transferSlack: input.transferSlack,
          ...DEFAULT_JOURNEY_CONFIG,
          includeCancellations: true,
          lineFilter: input.lineFilter?.length ? input.lineFilter : undefined,
          via: input.via ? toViaLocation(input.via) : undefined,
        }),
      });
      const {
        trip,
      }: { trip: TripsType['trip'] & { tripPatterns: BffTripPattern[] } } =
        await result.json();

      const trips: TripsType = {
        trip: {
          ...trip,
          tripPatterns: trip.tripPatterns.map(toExtendedTripPattern),
        },
      };

      // Invalid cast. Input is not FromToTripQuery at this point
      addAssistantTripToCache(input as FromToTripQuery, trips);

      return trips;
    },

    async nonTransitTrips(input) {
      const result = await request('/v2/trips/non-transit', {
        method: 'POST',
        body: JSON.stringify({
          from: toLocation(input.from),
          to: toLocation(input.to),
          arriveBy: input.searchTime.mode === 'arriveBy',
          when: getSearchDate(input),
          walkSpeed: input.walkSpeed,
          directModes: input.directModes,
        }),
      });
      // The trip patterns of all direct modes, in one list.
      const tripPatterns: BffTripPattern[] = await result.json();

      const nonTransits: NonTransitTripData = {};

      for (const tripPattern of tripPatterns) {
        const mode = tripPattern.legs[0].mode;
        const rentedBike = tripPattern.legs.some((leg) => leg.rentedBike);
        const key = rentedBike
          ? 'bikeRentalTrip'
          : mode === Mode.Foot
            ? 'footTrip'
            : mode === Mode.Bicycle
              ? 'bicycleTrip'
              : undefined;

        if (!key || nonTransits[key]) continue;

        if (!tripPattern.duration) {
          throw Error('Trip pattern duration is required, but missing');
        }

        nonTransits[key] = {
          duration: tripPattern.duration,
          mode,
          rentedBike,
          tripPattern: toExtendedTripPattern(tripPattern),
        };
      }

      return nonTransits;
    },

    async refreshSingleTrip(tripPattern) {
      const result = await request('/v3/singleTrip', {
        method: 'POST',
        body: JSON.stringify(toBffTripPattern(tripPattern)),
      });
      return toExtendedTripPattern(await result.json());
    },
  };
}

/**
 * Adds the fields planner-web's trip components read, but atb-bff does not
 * return.
 */
export function toExtendedTripPattern(
  tripPattern: BffTripPattern,
): ExtendedTripPatternType {
  const now = new Date().toISOString();
  return {
    ...tripPattern,
    legs: tripPattern.legs.map((leg) => extendLeg(leg, leg.refreshedAt ?? now)),
  };
}

type ExtendableLeg = {
  mode: Mode;
  transportSubmode?: Parameters<typeof mapToMapLegs>[2];
  pointsOnLink?: Parameters<typeof mapToMapLegs>[0] | null;
  fromPlace?: Parameters<typeof mapToMapLegs>[3];
  toPlace?: Parameters<typeof mapToMapLegs>[4];
  line?: {
    notices?: GraphQlNotice[] | null;
    flexibleLineType?: string | null;
  } | null;
  serviceJourney?: {
    notices?: GraphQlNotice[] | null;
    journeyPattern?: { notices?: GraphQlNotice[] | null } | null;
  } | null;
  fromEstimatedCall?: { notices?: GraphQlNotice[] | null } | null;
  toEstimatedCall?: { notices?: GraphQlNotice[] | null } | null;
};

/**
 * Extends a GraphQL leg with the convenience properties used by the client:
 * mapLegs for map rendering, filtered notices, and the refreshedAt timestamp
 * used to determine staleness when refreshing a trip.
 */
function extendLeg<T extends ExtendableLeg>(
  leg: T,
  refreshedAt: string,
): T & {
  mapLegs: MapLegType[];
  notices: NoticeFragment[];
  refreshedAt: string;
} {
  return {
    ...leg,
    mapLegs: leg.pointsOnLink?.points
      ? mapToMapLegs(
          leg.pointsOnLink,
          leg.mode,
          leg.transportSubmode,
          leg.fromPlace,
          leg.toPlace,
          !!leg.line?.flexibleLineType,
        )
      : [],
    notices: mapAndFilterNotices([
      ...(leg.line?.notices ?? []),
      ...(leg.serviceJourney?.notices ?? []),
      ...(leg.serviceJourney?.journeyPattern?.notices ?? []),
      ...(leg.fromEstimatedCall?.notices ?? []),
      ...(leg.toEstimatedCall?.notices ?? []),
    ]),
    refreshedAt,
  };
}

function mapAndFilterNotices(notices: GraphQlNotice[]): NoticeFragment[] {
  const mappedNotices = notices
    .map((notice) => {
      if (!notice) return;
      return {
        id: notice.id,
        text: notice.text,
      };
    })
    .filter((n) => n) as NoticeFragment[];

  return filterNotices(mappedNotices);
}

/**
 * Removes the fields added by `toExtendedTripPattern`, since the journey
 * service rejects unknown fields.
 */
export function toBffTripPattern(
  tripPattern: ExtendedTripPatternType,
): BffTripPattern {
  return {
    ...tripPattern,
    legs: tripPattern.legs.map(({ mapLegs, notices, ...leg }) => leg),
  };
}

function getSearchDate(input: NonTransitTripInput | TripInput) {
  return input.searchTime.mode !== 'now'
    ? new Date(input.searchTime.dateTime)
    : new Date();
}

function toLocation(feature: GeocoderFeature) {
  return {
    place: feature.id,
    coordinates: {
      latitude: feature.geometry.coordinates[1],
      longitude: feature.geometry.coordinates[0],
    },
    name: feature.name,
  };
}

/**
 * Stop places, which are in the venue layer, are visited by ID. Other
 * locations are visited by coordinates.
 */
function toViaLocation(via: GeocoderFeature) {
  if (via.layer === 'venue') return { place: via.id };
  return { coordinates: toLocation(via).coordinates };
}
