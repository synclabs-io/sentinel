import type { DBUser } from "@/libs/db/schemas";

export interface RegisterUserCommand {
    username: string;
    password: string;
}

export interface RegisterUserReturnCommand {
    success: boolean;
    token: string;
    user: DBUser;   
}

export interface UserSession {
    userid: string;
    ip: string;
    userAgent: string;
    createdAt: number;
}