import { EventDto, UpdateEventDto } from "../dtos/events.dto.js";
import { createEvent, deleteEventById, getAllEvents, getEventById, updateEvent } from "../repositories/events.repository.js";
import { notFound } from "../utils/api-error.js";

export const getAllEventsService = async () => {
    const events = await getAllEvents();
    if (!events || events.length === 0) {
        throw notFound('No events found');
    }
    return events;
}

export const getEventByIdService = async (id: number) => {
    const event = await getEventById(id);
    if (!event) {
        throw notFound('Event not found');
    }
    return event;
}


export const createEventService = async (eventData: EventDto) => { 
    const event = await createEvent(eventData);
    return event;
}

export const updateEventService = async (id: number, eventData: UpdateEventDto) => {
    const event = await getEventById(id);
    if (!event) {
        throw notFound('Event not found');
    }
    const updatedEvent = await updateEvent(id, eventData);
    return updatedEvent;
}

export const deleteEventByIdService = async (id: number) => {
    const event = await getEventById(id);
    if (!event) {
        throw notFound('Event not found');
    }

    const deletedEvent = await deleteEventById(id);
    return deletedEvent;
}