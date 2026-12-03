import type Redis from "ioredis";
import type { IUserRepository } from "./repository";
import type { LoginUserCommand, LoginUserReturnCommand, LogoutCommand, LogoutReturnCommand, MeUserCommand, MeUserReturnCommand, RegisterUserCommand, RegisterUserReturnCommand, UserSession } from "./dto";
import { Token } from "@/domain/value_objects/token";
import { config } from "@/config";
import { ORPCError } from "@orpc/client";

export class UserService {
    constructor(
        private repo: IUserRepository,
        private cache: Redis,
    ) {}

    async register(cmd: RegisterUserCommand, ip: string, userAgent: string): Promise<RegisterUserReturnCommand> {
        const existing = await this.repo.findByUsername(cmd.username)
        if (existing) {
            throw new ORPCError("CONFLICT", {
                message: "Username already exists",
            });
        }

        const hashPassword = (await Bun.password.hash(cmd.password)).toString();

        const created = await this.repo.create({
            username: cmd.username,
            password: hashPassword,
        });

        const token = Token.generate(32);

        const sessionPayload: UserSession = {
            userid: created.id,
            ip: ip,
            userAgent: userAgent,
            createdAt: Date.now(),
        };

        await this.cache.set(
            `session:${token.hash}`,
            JSON.stringify(sessionPayload),
            'EX',
            config.SESSION_TTL_SECONDS,
        );

        return {
            success: true,
            token: token.value,
            user: created,
        }
    }

    async login(cmd: LoginUserCommand, ip: string, userAgent: string): Promise<LoginUserReturnCommand> {
        const user = await this.repo.findByUsername(cmd.username)
        if (!user) {
            throw new ORPCError("UNAUTHORIZED", {
                message: "Invalid username or password",
            })
        }

        const verify = await Bun.password.verify(cmd.password, user.password)
        if (!verify) {
            throw new ORPCError("UNAUTHORIZED", {
                message: "Invalid username or password",
            })
        }

        const token = Token.generate(32)

        const sessionPayload: UserSession = {
            userid: user.id,
            ip: ip,
            userAgent: userAgent,
            createdAt: Date.now(),
        };

        await this.cache.set(
            `session:${token.hash}`,
            JSON.stringify(sessionPayload),
            "EX",
            config.SESSION_TTL_SECONDS,
        )

        return {
            success: true,
            token: token.value,
        }
    }

    async me(cmd: MeUserCommand): Promise<MeUserReturnCommand> {
        const user = await this.repo.findByID(cmd.user_id)
        if (!user) {
            throw new ORPCError("NOT_FOUND", {
                message: "user not found",
            })
        }

        return {
            success: true,
            user: user,
        };
    }

    async logout(cmd: LogoutCommand): Promise<LogoutReturnCommand> {
        const hash = Token.fromToken(cmd.token)

        await this.cache.del(`session:${hash.hash}`)

        return { success: true };
    }
}