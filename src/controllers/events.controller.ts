import { Request, Response } from "express";
import { createEventService, deleteEventByIdService, getAllEventsService, getEventByIdService, updateEventService } from "../services/events.service.js";
import { sendSuccess } from "../utils/api-response.js";

export const getAllEventsController = async (_req: Request, res: Response) => {
        const events = await getAllEventsService();
        sendSuccess(res, events);
}

export const getEventByIdController = async (req: Request, res: Response) => {
    const { id } = req.params;
    const event = await getEventByIdService(Number(id));
    sendSuccess(res, event);
}

export const createEventController = async (req: Request, res: Response) => {
    const eventData = req.body;
    const newEvent = await createEventService(eventData);
    sendSuccess(res, newEvent, 201, 'Event created successfully');
}

export const updateEventController = async (req: Request, res: Response) => {
    const { id } = req.params;
    const eventData = req.body;
    const updatedEvent = await updateEventService(Number(id), eventData);
    sendSuccess(res, updatedEvent, 200, 'Event updated successfully');
}

export const deleteEventController = async (req: Request, res: Response) => {
    const { id } = req.params;
    const deletedEvent = await deleteEventByIdService(Number(id));
    sendSuccess(res, deletedEvent, 200, 'Event deleted successfully');
}