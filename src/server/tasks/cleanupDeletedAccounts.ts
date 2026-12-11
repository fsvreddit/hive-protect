import { TaskRequest, TaskResponse } from "@devvit/web/server";
import type { Context } from "hono";
import { cleanupDeletedAccounts } from "../core";

export type CleanupDeletedAccountsJobData = {
    jobGuid?: string;
    fromCron: boolean;
};

export const handleCleanupDeletedAccountsJob = async (c: Context) => {
    const jobRequest = await c.req.json<TaskRequest<CleanupDeletedAccountsJobData>>();

    await cleanupDeletedAccounts(jobRequest);

    return c.json<TaskResponse>({ message: "cleanup deleted accounts job completed" }, 200);
};
