import express, {Express} from "express";
import { usersRouter } from "./routes/users.routes.js";
import { errorHandler } from "./middlewares/error-handlers.js";
import { routeNotFoundHandler } from "./middlewares/route_not_found.js";
import { eventsRouter } from "./routes/events.routes.js";

const app: Express = express();

app.use(express.json());

app.get('/health', (_req, res) => {
    res.json({
        status: 'ok',
        message: 'Service is running',
        timestamp: new Date().toISOString()
    });
});

app.use('/users', usersRouter);
app.use('/events', eventsRouter);

app.use(routeNotFoundHandler);
app.use(errorHandler)
export default app;