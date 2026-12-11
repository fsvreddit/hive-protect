import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { onAppInstallOrUpgrade } from "./onAppInstallOrUpgrade.js";
import { onCommentCreate } from "./onCommentCreate.js";
import { onPostCreate } from "./onPostCreate.js";
import { onModAction } from "./onModAction.js";

export const triggerRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onAppInstall",
        path: "/internal/triggers/app-install",
        handler: onAppInstallOrUpgrade,
    },
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onAppUpgrade",
        path: "/internal/triggers/app-upgrade",
        handler: onAppInstallOrUpgrade,
    },
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onCommentCreate",
        path: "/internal/triggers/comment-create",
        handler: onCommentCreate,
    },
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onPostCreate",
        path: "/internal/triggers/post-create",
        handler: onPostCreate,
    },
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onModAction",
        path: "/internal/triggers/mod-action",
        handler: onModAction,
    },
];
