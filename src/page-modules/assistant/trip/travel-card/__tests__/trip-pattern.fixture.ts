import { ExtendedTripPatternWithDetailsType } from '@atb/page-modules/assistant';
import { TripPatternFragment } from '@atb/page-modules/assistant/journey-gql/trip-with-details.generated';
import { Mode } from '@atb/modules/graphql-types/journeyplanner-types_v3.generated.ts';
import { TransportSubmode } from '@atb/modules/graphql-types';

export const tripPatternFixture: TripPatternFragment = {
  expectedStartTime: '2023-01-01T01:00:00+01:00',
  expectedEndTime: '2023-01-01T02:00:00+01:00',
  legs: [
    {
      mode: Mode.Bus,
      distance: 1,
      duration: 1,
      aimedStartTime: '2023-01-01T01:00:00+01:00',
      aimedEndTime: '2023-01-01T02:00:00+01:00',
      expectedEndTime: '2023-01-01T02:00:00+01:00',
      expectedStartTime: '2023-01-01T01:00:00+01:00',
      realtime: false,
      transportSubmode: TransportSubmode.RegionalBus,
      line: {
        id: 'ATB:Line:1',
        publicCode: '1',
        flexibleLineType: undefined,
        notices: [],
      },
      fromEstimatedCall: {
        aimedDepartureTime: '2023-01-01T01:00:00+01:00',
        expectedDepartureTime: '2023-01-01T01:00:00+01:00',
        quay: { publicCode: '1', name: 'From' },
        situations: [],
        stopPositionInPattern: 0,
        notices: [],
        cancellation: false,
        requestStop: false,
      },
      situations: [],
      fromPlace: {
        name: 'From',
        quay: {
          publicCode: '1',
          name: 'From',
          description: undefined,
          id: 'NSR:Quay:1',
          situations: [],
          tariffZones: [],
        },
        latitude: 1,
        longitude: 1,
      },
      toPlace: {
        name: 'To',
        quay: {
          publicCode: '2',
          name: 'To',
          description: undefined,
          id: 'NSR:Quay:2',
          situations: [],
          tariffZones: [],
        },
        latitude: 1,
        longitude: 1,
      },
      intermediateEstimatedCalls: [],
      serviceJourneyEstimatedCalls: [],
      bookingArrangements: {},
      serviceJourney: {
        id: 'ATB:ServiceJourney:1',
        notices: [],
        journeyPattern: {
          notices: [],
        },
      },
    },
  ],
};

export const tripPatternWithDetailsFixture: ExtendedTripPatternWithDetailsType =
  {
    expectedStartTime: '2023-01-01T01:00:00+01:00',
    expectedEndTime: '2023-01-01T02:00:00+01:00',
    legs: [
      {
        mode: Mode.Bus,
        distance: 1,
        duration: 1,
        aimedStartTime: '2023-01-01T01:00:00+01:00',
        aimedEndTime: '2023-01-01T02:00:00+01:00',
        expectedEndTime: '2023-01-01T02:00:00+01:00',
        expectedStartTime: '2023-01-01T01:00:00+01:00',
        realtime: false,
        transportSubmode: TransportSubmode.RegionalBus,
        intermediateEstimatedCalls: [],
        serviceJourneyEstimatedCalls: [],
        mapLegs: [],
        notices: [],
        line: {
          id: 'ATB:Line:1',
          publicCode: '1',
          flexibleLineType: undefined,
          notices: [],
        },
        fromEstimatedCall: {
          aimedDepartureTime: '2023-01-01T01:00:00+01:00',
          expectedDepartureTime: '2023-01-01T01:00:00+01:00',
          quay: { publicCode: '1', name: 'From' },
          situations: [],
          stopPositionInPattern: 0,
          notices: [],
          cancellation: false,
          requestStop: false,
        },
        situations: [],
        fromPlace: {
          latitude: 10.0,
          longitude: 63.0,
          name: 'FromPlaceName',
          quay: {
            publicCode: '1',
            name: 'From',
            description: undefined,
            id: 'NSR:Quay:1',
            situations: [],
            tariffZones: [],
          },
        },
        toPlace: {
          latitude: 10.0,
          longitude: 63.5,
          name: 'ToPlaceName',
          quay: {
            publicCode: '2',
            name: 'To',
            description: undefined,
            id: 'NSR:Quay:2',
            situations: [],
            tariffZones: [],
          },
        },
        serviceJourney: {
          id: 'ATB:ServiceJourney:1',
          notices: [],
          journeyPattern: {
            notices: [],
          },
        },
      },
    ],
  };
