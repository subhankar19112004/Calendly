
import { z } from "zod";

export const EventSchema = z.object({
    title: z.string().min(1).max(200),
    description: z.string().max(1000).optional(),
    durationMinutes: z.number().min(15).max(120).default(30),
    isActive: z.boolean().default(true),
    locationType: z.enum(['online', 'in-person']).default('online'),
    locationValue: z.string().optional(),
    bufferBeforeMinutes: z.number().min(0).max(120).default(0),
    bufferAfterMinutes: z.number().min(0).max(120).default(0),
    slug: z.string().min(1).max(100).regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens').optional(),
});

export const UpdateEventSchema = EventSchema.partial();

export type EventDto = z.infer<typeof EventSchema>;
export type UpdateEventDto = z.infer<typeof UpdateEventSchema>;