import { ORPCError, os } from "@orpc/server";
import type { AppContext } from "./context";
import { UserService } from "@/modules/user/service";
import { UserRepository } from "@/modules/user/repository";
import { db } from "../db";
import { redis } from "../cache";
import { getCookie } from "@orpc/server/helpers";
import { Token } from "@/domain/value_objects/token";
import type { UserSession } from "@/modules/user/dto";

export const orpc = os.$context<AppContext>();

export const withUserService = orpc.middleware(async ({ context, next }) => {
    const userRepo = new UserRepository(db)
    const userService = new UserService(userRepo, redis)
    
    return next({
        context: {...context, userService},
    });
});

export const withCache = orpc.middleware(async ({ context, next }) => {
    return next({
        context: {...context, redis}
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

export const withAuth = orpc.middleware(async ({ context, next }) => {
    const token = getCookie(context.reqHeaders, "session")
    if (!token) {
        throw new ORPCError("UNAUTHORIZED", {
            message: "unauthorized",
        });
    };

    const hash = Token.fromToken(token)

    const raw = await redis.get(`session:${hash.hash}`)
    if (!raw) {
        throw new ORPCError("UNAUTHORIZED", {
            message: "unauthorized",
        });
    };

    const sessionPayload = JSON.parse(raw) as UserSession
    if (!sessionPayload) {
        throw new ORPCError("UNAUTHORIZED", {
            message: "unauthorized",
        });
    };

    const id = sessionPayload.userid

    return next({
        context: {...context, id, token}
    });
});