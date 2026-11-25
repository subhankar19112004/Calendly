import { prisma } from "../config/database.js";
import { EventDto, UpdateEventDto } from "../dtos/events.dto.js";

// Read all events from the database
export const getAllEvents = async () => {
    const events = await prisma.event_type.findMany();
    return events;
};

// Read a specific event by its ID from the database
export const getEventById = async (id: number) => {
    const event = await prisma.event_type.findUnique({
        where: { id },
    });
    return event;
}

// Create a new event in the database
export const createEvent = async (eventData: EventDto) => {
    const event = await prisma.event_type.create({
        data: eventData,
    });
    return event;
} 

// Update an existing event in the database
export const updateEvent = async (id: number, eventData: UpdateEventDto) => {
    const event = await prisma.event_type.update({
        where: { id },
        data: eventData,
    });
    return event;
}

// Delete an event from the database by its ID
export const deleteEventById = async (id: number) => {
    const event = await prisma.event_type.delete({
        where: { id },
    });
    return event;
}