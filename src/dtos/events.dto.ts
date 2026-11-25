
import { z } from "zod";

export const EventSchema = z.object({
    hostId: z.number()
        .int("Host ID must be an integer")
        .positive("Invalid host ID"),

    title: z.string()
        .min(1, "Title is required")
        .max(100, "Title must be less than 100 characters"),

    description: z.string()
        .max(500, "Description must be less than 500 characters")
        .nullable()
        .optional(),

    durationMinutes: z.number()
        .int("Duration must be an integer")
        .positive("Duration must be a positive number"),

    isActive: z.boolean()
        .optional()
        .default(true),

    locationType: z.string()
        .default("online"),

    locationValue: z.string()
        .max(200, "Location value must be less than 200 characters")
        .nullable()
        .optional(),

    bufferTimeBeforeMinutes: z.number()
        .int("Buffer time before must be an integer")
        .nonnegative("Buffer time before must be non-negative")
        .optional()
        .default(0),

    bufferTimeAfterMinutes: z.number()
        .int("Buffer time after must be an integer")
        .nonnegative("Buffer time after must be non-negative")
        .optional()
        .default(0),
});

export const UpdateEventSchema = z.object({
    hostId: z.number()
        .int("Host ID must be an integer")
        .positive("Invalid host ID"),

    title: z.string()
        .min(1, "Title is required")
        .max(100, "Title must be less than 100 characters"),

    description: z.string()
        .max(500, "Description must be less than 500 characters")
        .nullable()
        .optional(),

    durationMinutes: z.number()
        .int("Duration must be an integer")
        .positive("Duration must be a positive number"),

    isActive: z.boolean()
        .optional()
        .default(true),

    locationType: z.string()
        .default("online"),

    locationValue: z.string()
        .max(200, "Location value must be less than 200 characters")
        .nullable()
        .optional(),

    bufferTimeBeforeMinutes: z.number()
        .int("Buffer time before must be an integer")
        .nonnegative("Buffer time before must be non-negative")
        .optional()
        .default(0),

    bufferTimeAfterMinutes: z.number()
        .int("Buffer time after must be an integer")
        .nonnegative("Buffer time after must be non-negative")
        .optional()
        .default(0),
}).refine((data) => data.hostId || data.title || data.description || data.durationMinutes || data.isActive || data.locationType || data.locationValue || data.bufferTimeBeforeMinutes || data.bufferTimeAfterMinutes, {
    message: "At least one field must be provided for update",
});

export type EventDto = z.infer<typeof EventSchema>;
export type UpdateEventDto = z.infer<typeof UpdateEventSchema>;