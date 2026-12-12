import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { SchedulerJob } from "../core";
import { handleCheckUserQueueJob } from "./checkUserQueue.js";
import { handleCleanupDeletedAccountsJob } from "./cleanupDeletedAccounts.js";
import { handleSendDailyDigestJob } from "./sendDailyDigest.js";
import { handleUpgradeNotifier } from "@fsvreddit/fsv-devvit-web-helpers";

export type { ProcessUserCheckQueueData } from "./checkUserQueue.js";
export type { CleanupDeletedAccountsJobData } from "./cleanupDeletedAccounts.js";

export const taskRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.Task,
        jobName: SchedulerJob.CheckUserQueue,
        path: "/internal/tasks/check-user-queue",
        handler: handleCheckUserQueueJob,
    },
    {
        type: DevvitRouteType.Task,
        jobName: SchedulerJob.CleanupDeletedAccounts,
        path: "/internal/tasks/cleanup-deleted-accounts",
        handler: handleCleanupDeletedAccountsJob,
    },
    {
        type: DevvitRouteType.Task,
        jobName: SchedulerJob.DailyDigest,
        path: "/internal/tasks/send-daily-digest",
        handler: handleSendDailyDigestJob,
    },
    {
        type: DevvitRouteType.Task,
        jobName: SchedulerJob.UpgradeNotifier,
        path: "/internal/tasks/upgrade-notifier",
        handler: handleUpgradeNotifier,
    },
];
