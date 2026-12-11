import { DevvitRouteDefinition } from "devvit-routes-helper";
import { triggerRoutes } from "../triggers";
import { validatorRoutes } from "../validators";
import { taskRoutes } from "../tasks";
import { menuRoutes } from "../menu";

export const routes: DevvitRouteDefinition = [
    ...triggerRoutes,
    ...validatorRoutes,
    ...taskRoutes,
    ...menuRoutes,
];
