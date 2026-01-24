// src/repositories/UserRepository.ts
import { User } from '../types';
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

  findById(id: string): User | undefined {
    return this.users.find(user => user.id === id);
  }

  findAll(): User[] {
    return this.users;
  }

  update(id: string, data: Partial<User>): User | undefined {
    const userIndex = this.users.findIndex(user => user.id === id);
    if (userIndex === -1) return undefined;

    // Atualiza apenas os campos enviados, mantendo os antigos
    const updatedUser = { ...this.users[userIndex], ...data };
    this.users[userIndex] = updatedUser;
    
    return updatedUser;
  }

  delete(id: string): boolean {
    const userIndex = this.users.findIndex(user => user.id === id);
    if (userIndex === -1) return false;

    this.users.splice(userIndex, 1);
    return true;
  }

  findBySusId(susId: string): User | undefined {
    return this.users.find(user => user.susId === susId);
  }

  // ADICIONE ESTE NOVO MÉTODO:
  count(): number {
    return this.users.length;
  }
}

export default new UserRepository();