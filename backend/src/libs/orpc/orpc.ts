import { os } from "@orpc/server";
import type { AppContext } from "./context";
import { UserService } from "@/modules/user/service";
import { UserRepository } from "@/modules/user/repository";
import { db } from "../db";
import { redis } from "../cache";

export const orpc = os.$context<AppContext>();

export const withUserService = orpc.middleware(async ({ context, next }) => {
    const userRepo = new UserRepository(db)
    const userService = new UserService(userRepo, redis)
    
    return next({
        context: {...context, userService},
    });
});

export const withMeta = orpc.middleware(async ({ context, next }) => {
    const ip =
        context.reqHeaders?.get("x-forwarded-for")?.split(",")[0]?.trim() ??
        context.reqHeaders?.get("x-real-ip") ??
        "0.0.0.0";
        
    const userAgent = context.reqHeaders?.get("user-agent") ?? "unknown";

    return next({
        context: {...context, ip, userAgent},
    });
});