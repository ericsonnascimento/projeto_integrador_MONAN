// src/repositories/UserRepository.ts
import { User, UserProfile, PermissionLevel } from '../types';
import { v4 as uuidv4 } from 'uuid';

class UserRepository {
  private users: User[] = [];

  create(data: Omit<User, 'id'>): User {
    const newUser: User = {
      id: uuidv4(),
      ...data
    };
    
    this.users.push(newUser);
    return newUser;
  }

  findByEmail(email: string): User | undefined {
    return this.users.find(user => user.email === email);
  }
}

export default new UserRepository();