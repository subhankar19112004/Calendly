import { prisma } from "../config/database.js";

export const getAllEvents = async () => {
    const events = await prisma.event_type.findMany();
    return events;
};