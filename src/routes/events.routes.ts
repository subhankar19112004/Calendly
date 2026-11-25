import { Router } from "express";
import {
    createEventController,
    deleteEventController,
    getAllEventsController,
    getEventByIdController,
    updateEventController
} from "../controllers/events.controller.js";
import { validate } from "../middlewares/validate.js";
import { EventSchema, UpdateEventSchema } from "../dtos/events.dto.js";


export const eventsRouter: Router = Router();

eventsRouter.get("/", getAllEventsController);
eventsRouter.get("/:id", getEventByIdController);
eventsRouter.post("/", validate(EventSchema), createEventController);
eventsRouter.put("/:id", validate(UpdateEventSchema), updateEventController);
eventsRouter.delete("/:id", deleteEventController);