import type { DBSchema } from "@/libs/db";
import { users, type DBUser, type NewDBUsers } from "@/libs/db/schemas";
import { eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";

export interface IUserRepository {
    create(user: NewDBUsers): Promise<DBUser>;
    findByUsername(username: string): Promise<DBUser | null>;
    findByID(user_id: string): Promise<DBUser | null>
}

export class UserRepository implements IUserRepository {
    constructor(private db: NodePgDatabase<DBSchema>) {}

    async create(user: NewDBUsers): Promise<DBUser> {
        const [created] = await this.db.insert(users).values(user).returning();
        return created!;
    }

    async findByUsername(username: string): Promise<DBUser | null> {
        const [user] = await this.db
            .select()
            .from(users)
            .where(eq(users.username, username))
            .limit(1);
        return user ?? null;
    }

    async findByID(user_id: string): Promise<DBUser | null> {
        const [user] = await this.db
            .select()
            .from(users)
            .where(eq(users.id, user_id))
            .limit(1);
        return user ?? null;
    }
}