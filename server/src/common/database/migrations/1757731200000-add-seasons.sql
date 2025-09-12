-- Create Season and SeasonBikecheck tables

-- public."Season" definition
CREATE TABLE IF NOT EXISTS "Season" (
  id bigserial PRIMARY KEY,
  name varchar(255) NOT NULL,
  "startsAt" timestamptz NOT NULL,
  "endsAt" timestamptz NULL,
  "createdAt" timestamptz NOT NULL DEFAULT NOW(),
  "updatedAt" timestamptz NOT NULL DEFAULT NOW()
);

-- public."SeasonBikecheck" definition
CREATE TABLE IF NOT EXISTS "SeasonBikecheck" (
  "seasonId" int8 NOT NULL,
  "bikecheckId" int8 NOT NULL,
  "createdAt" timestamptz NOT NULL DEFAULT NOW(),
  PRIMARY KEY ("seasonId", "bikecheckId"),
  CONSTRAINT "SeasonBikecheck_seasonId_fkey" FOREIGN KEY ("seasonId") REFERENCES "Season"(id) ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT "SeasonBikecheck_bikecheckId_fkey" FOREIGN KEY ("bikecheckId") REFERENCES "Bikecheck"(id) ON UPDATE CASCADE ON DELETE CASCADE
);


