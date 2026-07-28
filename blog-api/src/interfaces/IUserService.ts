import { User, UpdateUserInput } from '../types/user.js';

export interface IUserService {
    getProfile(userId: string): Promise<Omit<User, 'password'>>;
    updateProfile(userId: string, input: UpdateUserInput): Promise<Omit<User, 'password'>>;
}
