import { EventDto, UpdateEventDto } from "../dtos/events.dto.js";
import { createEvent, deleteEventById, getAllEvents, getEventById, slugExistsForHost, updateEvent } from "../repositories/events.repository.js";
import { conflict, notFound } from "../utils/api-error.js";

export const getAllEventsService = async (hostId: number) => {
    const events = await getAllEvents(hostId);
    if (!events || events.length === 0) {
        throw notFound('No events found');
    }
    return events;
}

export const getEventByIdService = async (id: number, hostId: number) => {
    const event = await getEventById(id, hostId);
    if (!event) {
        throw notFound('Event not found');
    }
    return event;
}

const makeSlug = (title: string) => title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const createEventService = async (hostId: number, eventData: EventDto) => {
    const slug = eventData.slug ?? makeSlug(eventData.title);
    if (!slug) {
        throw conflict('Could not generate a slug for the event');
    }

    if (await slugExistsForHost(hostId, slug)) {
        throw conflict('An event with this slug already exists; choose a different slug');
    }

    const event = await createEvent(hostId, { ...eventData, slug });
    return event;
}


export const updateEventService = async (id: number, hostId: number, eventData: UpdateEventDto) => {
    const event = await getEventById(id, hostId);
    if (!event) {
        throw notFound('Event not found');
    }

    if (eventData.slug && eventData.slug !== event.slug && await slugExistsForHost(hostId, eventData.slug)) {
        throw conflict('An event with this slug already exists; choose a different slug');
    }

    const updatedEvent = await updateEvent(id, hostId, eventData);
    return updatedEvent;
}

export const deleteEventByIdService = async (id: number, hostId: number) => {
    const event = await getEventById(id, hostId);
    if (!event) {
        throw notFound('Event not found');
    }

    const deletedEvent = await deleteEventById(id, hostId);
    return deletedEvent;
}