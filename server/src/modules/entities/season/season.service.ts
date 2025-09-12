import { Injectable } from '@nestjs/common';
import { PoolClient } from 'pg';

@Injectable()
export class SeasonService {
  async getActiveSeasonId(client: PoolClient): Promise<string | null> {
    const { rows } = await client.query(
      'SELECT id FROM "Season" WHERE "startsAt" <= NOW() AND ("endsAt" IS NULL OR "endsAt" >= NOW()) ORDER BY "startsAt" DESC LIMIT 1',
    );
    return rows[0]?.id ?? null;
  }

  async attachBikecheck(
    client: PoolClient,
    seasonId: string,
    bikecheckId: string,
  ): Promise<void> {
    await client.query(
      'INSERT INTO "SeasonBikecheck" ("seasonId", "bikecheckId") VALUES ($1, $2) ON CONFLICT DO NOTHING',
      [seasonId, bikecheckId],
    );
  }
}


