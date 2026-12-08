import { prisma } from "../config/database.js";
import { EventDto, UpdateEventDto } from "../dtos/events.dto.js";

export const getAllEvents = async (hostId: number) => {
    const events = await prisma.event_type.findMany({
        where: { hostId },
        orderBy: { createdAt: "desc" },
    });
    return events;
};

export const getEventById = async (id: number, hostId: number) => {
    const event = await prisma.event_type.findUnique({
        where: { id, hostId },
    });
    return event;
};

export const createEvent = async (hostId: number, eventData: EventDto & { slug: string }) => {
    const event = await prisma.event_type.create({
        data: {
            hostId,
            title: eventData.title,
            description: eventData.description,
            durationMinutes: eventData.durationMinutes,
            isActive: eventData.isActive,
            locationType: eventData.locationType,
            locationValue: eventData.locationValue,
            bufferTimeBeforeMinutes: eventData.bufferBeforeMinutes,
            bufferTimeAfterMinutes: eventData.bufferAfterMinutes,
            slug: eventData.slug,
        },
    });
    return event;
};

export const updateEvent = async (id: number, hostId: number, eventData: UpdateEventDto) => {
    const {
        bufferBeforeMinutes,
        bufferAfterMinutes,
        ...data
    } = eventData;

    const event = await prisma.event_type.update({
        where: { id, hostId },
        data: {
            ...data,
            ...(bufferBeforeMinutes !== undefined && { bufferTimeBeforeMinutes: bufferBeforeMinutes }),
            ...(bufferAfterMinutes !== undefined && { bufferTimeAfterMinutes: bufferAfterMinutes }),
        },
    });
    return event;
};

export const deleteEventById = async (id: number, hostId: number) => {
    const event = await prisma.event_type.delete({
        where: { id, hostId },
    });
    return event;
};

export const slugExistsForHost = async (hostId: number, slug: string) => {
    const event = await prisma.event_type.findFirst({
        where: { hostId, slug },
        select: { id: true },
    });
    return event !== null;
};