import type Redis from "ioredis";
import type { IUserRepository } from "./repository";
import type { RegisterUserCommand, RegisterUserReturnCommand, UserSession } from "./dto";
import { Token } from "@/domain/value_objects/token";
import { config } from "@/config";

export class UserService {
    constructor(
        private repo: IUserRepository,
        private cache: Redis,
    ) {}

    async register(cmd: RegisterUserCommand, ip: string, userAgent: string): Promise<RegisterUserReturnCommand> {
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
}