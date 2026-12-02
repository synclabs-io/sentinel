import { appRouter } from "@/libs/orpc/router";
import { RPCHandler } from "@orpc/server/fetch";
import { RequestHeadersPlugin, ResponseHeadersPlugin } from "@orpc/server/plugins";
import { cors } from "@elysiajs/cors";
import Elysia from "elysia";
import { config } from "@/config";

const handler = new RPCHandler(appRouter, {
    plugins: [
        new ResponseHeadersPlugin(),
        new RequestHeadersPlugin(),
    ],
});

const app = new Elysia()
    .use(
        cors({
            origin: config.CORS_ORIGIN,
            methods: ["GET", "POST", "OPTIONS", "PUT", "DELETE"],
            allowedHeaders: ["Content-Type"],
            credentials: true,
        }),
    )
    .all("/rpc*", async ({ request }) => {
        const { response } = await handler.handle(request, { prefix: "/rpc" });
        return response ?? new Response("Not found", { status: 404 });
    }, {
        parse: "none",
    })
    .listen({
        port: config.SERVER_PORT,
        hostname: config.SERVER_HOSTNAME,
    }, () => {
        console.log("✅ oRPC Elysia app successfully started!")
    })