import { Request, Response } from "express";
import { createEventService, deleteEventByIdService, getAllEventsService, getEventByIdService, updateEventService } from "../services/events.service.js";
import { badRequest, unauthorized } from "../utils/api-error.js";
import { sendSuccess } from "../utils/api-response.js";

const getHostId = (req: Request) => {
    const header = req.headers["x-user-id"];
    if (typeof header !== "string") {
        throw unauthorized("x-user-id header is required");
    }

    const hostId = Number(header);
    if (!Number.isSafeInteger(hostId) || hostId < 1) {
        throw badRequest("x-user-id header must be a valid positive integer");
    }

    return hostId;
};

const getEventId = (req: Request) => {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id < 1) {
        throw badRequest("Event ID must be a valid positive integer");
    }
    return id;
};

export const getAllEventsController = async (req: Request, res: Response) => {
    const events = await getAllEventsService(getHostId(req));
    sendSuccess(res, events);
}

export const getEventByIdController = async (req: Request, res: Response) => {
    const event = await getEventByIdService(getEventId(req), getHostId(req));
    sendSuccess(res, event);
}

export const createEventController = async (req: Request, res: Response) => {
    const eventData = req.body;
    const newEvent = await createEventService(getHostId(req), eventData);
    sendSuccess(res, newEvent, 201, 'Event created successfully');
}

export const updateEventController = async (req: Request, res: Response) => {
    const eventData = req.body;
    const updatedEvent = await updateEventService(getEventId(req), getHostId(req), eventData);
    sendSuccess(res, updatedEvent, 200, 'Event updated successfully');
}

export const deleteEventController = async (req: Request, res: Response) => {
    const deletedEvent = await deleteEventByIdService(getEventId(req), getHostId(req));
    sendSuccess(res, deletedEvent, 200, 'Event deleted successfully');
}