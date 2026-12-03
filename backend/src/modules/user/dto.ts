import type { DBUser } from "@/libs/db/schemas";

// Register schemas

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

// Login schemas

export interface LoginUserCommand {
    username: string;
    password: string;
}

export interface LoginUserReturnCommand {
    success: boolean;
    token: string;
}

// Me schemas

export interface MeUserCommand {
    user_id: string;
}

export interface MeUserReturnCommand {
    success: boolean;
    user: DBUser;
}

// Logout schemas

export interface LogoutCommand {
    token: string;
}

export interface LogoutReturnCommand {
    success: boolean;
}