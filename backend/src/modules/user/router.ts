import { config } from "@/config";
import { orpc, withAuth, withMeta, withUserService } from "@/libs/orpc/orpc";
import { setCookie } from "@orpc/server/helpers";
import z from "zod";

export const userRouter = {
    register: orpc
        .use(withMeta)
        .use(withUserService)
        .input(z.object({ username: z.string(), password: z.string() }))
        .handler(async ({ input, context }) => {
            const created = await context.userService.register({
                username: input.username,
                password: input.password,
            }, context.ip, context.userAgent);

            setCookie(context.resHeaders, "session", created.token, {
                httpOnly: true,
                maxAge: config.SESSION_TTL_SECONDS,
                secure: config.NODE_ENV === "production",
                path: "/",
                sameSite: "lax",
            });

            return created;
        }),
    login: orpc
        .use(withMeta)
        .use(withUserService)
        .input(z.object({ username: z.string(), password: z.string() }))
        .handler(async ({ input, context }) => {
            const resp = await context.userService.login({
                ...input,
            }, context.ip, context.userAgent);

            setCookie(context.resHeaders, "session", resp.token, {
                httpOnly: true,
                maxAge: config.SESSION_TTL_SECONDS,
                secure: config.NODE_ENV === "production",
                path: "/",
                sameSite: "lax",
            });

            return resp;
        }),
    me: orpc
        .use(withAuth)
        .use(withUserService)
        .handler(async ({ context }) => {
            const resp = await context.userService.me({
                user_id: context.id,
            });

            return resp;
        }),
    logout: orpc
        .use(withAuth)
        .use(withUserService)
        .handler(async ({ context }) => {
            const resp = await context.userService.logout({
                token: context.token,
            });

            setCookie(context.resHeaders, "session", "", {
                httpOnly: true,
                maxAge: 0,
                secure: config.NODE_ENV === "production",
                path: "/",
                sameSite: "lax",
            });

            return resp;
        }),
}