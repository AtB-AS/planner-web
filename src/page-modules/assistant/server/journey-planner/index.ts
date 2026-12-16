import { GraphQlRequester } from '@atb/modules/api-server';
import { LineData } from './validators';
import type { LineInput } from '../../types';
import {
  LinesDocument,
  LinesQuery,
  LinesQueryVariables,
} from '@atb/page-modules/assistant/journey-gql/lines.generated';

export type JourneyPlannerApi = {
  lines(input: LineInput): Promise<LineData>;
};

export function createJourneyApi(
  client: GraphQlRequester<'graphql-journeyPlanner3'>,
): JourneyPlannerApi {
  const api: JourneyPlannerApi = {
    async lines(input) {
      const result = await client.query<LinesQuery, LinesQueryVariables>({
        query: LinesDocument,
        variables: { authorities: input.authorities },
        fetchPolicy: 'cache-first',
      });

      if (result.error || result.errors) {
        throw result.error || result.errors;
      }

      return createLinesRecord(result.data.lines);
    },
  };

  return api;
}

function createLinesRecord(lines: LinesQuery['lines']) {
  const record: Record<string, string[]> = {};
  for (const line of lines) {
    if (!line.publicCode) continue;
    if (!record[line.publicCode]) {
      record[line.publicCode] = [];
    }

    record[line.publicCode].push(line.id);
  }
  return record;
}
