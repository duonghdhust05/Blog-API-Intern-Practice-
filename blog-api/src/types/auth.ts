import { User } from './user.js';

export interface LoginInput {
    email: string;
    password: string;
}

export interface RegisterInput {
    email: string;
    name: string;
    password: string;
}

export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
}

export interface AuthResponse {
    user: Omit<User, 'password'>;
    tokens: AuthTokens;
}
