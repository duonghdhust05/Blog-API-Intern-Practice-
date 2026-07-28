import { AuthResponse, LoginInput, RegisterInput } from '../types/auth.js';

export interface IAuthService {
    register(input: RegisterInput): Promise<AuthResponse>;
    login(input: LoginInput): Promise<AuthResponse>;
}
