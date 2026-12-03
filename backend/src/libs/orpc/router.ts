import { userRouter } from "../../modules/user/router";
import { os } from "@orpc/server";

export const appRouter = os.router({
    user: userRouter,
});

export type AppRouter = typeof appRouter;