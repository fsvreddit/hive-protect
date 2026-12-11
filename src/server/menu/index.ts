import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { handleToggleExemptionStatusMenu } from "./toggleExemptionStatus.js";

export const menuRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.Menu,
        path: "/internal/menu/toggle-exemption-status",
        handler: handleToggleExemptionStatusMenu,
    },
];
