ALTER TABLE "event_types" ADD COLUMN "slug" TEXT;

UPDATE "event_types"
SET "slug" = 'event-' || "id"::TEXT;

ALTER TABLE "event_types" ALTER COLUMN "slug" SET NOT NULL;

CREATE UNIQUE INDEX "event_types_hostId_slug_key" ON "event_types"("hostId", "slug");
