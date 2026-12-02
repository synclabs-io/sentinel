import { config } from "@/config";
import { orpc, withMeta, withUserService } from "@/libs/orpc/orpc";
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
        })
}