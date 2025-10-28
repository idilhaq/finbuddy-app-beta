import bcrypt from 'bcryptjs';
import { User, AuthUser } from '@/lib/types/auth';

class UserStore {
  private users: User[] = [];
  private readonly STORAGE_KEY = 'finbuddy_users';

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        try {
          this.users = JSON.parse(stored);
        } catch (error) {
          console.error('Error loading users from storage:', error);
          this.users = [];
        }
      }
    }
  }

  private saveToStorage(): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.users));
    }
  }

  async createUser(email: string, password: string): Promise<AuthUser> {
    // Check if user already exists
    if (this.findUserByEmail(email)) {
      throw new Error('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);
    
    // Create new user
    const newUser: User = {
      id: crypto.randomUUID(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      createdAt: new Date().toISOString(),
    };

    this.users.push(newUser);
    this.saveToStorage();

    // Return user without password
    return {
      id: newUser.id,
      email: newUser.email,
    };
  }

  async validateUser(email: string, password: string): Promise<AuthUser | null> {
    const user = this.findUserByEmail(email);
    
    if (!user) {
      return null;
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    
    if (!isValidPassword) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
    };
  }

  findUserByEmail(email: string): User | undefined {
    return this.users.find(user => user.email === email.toLowerCase().trim());
  }

  findUserById(id: string): User | undefined {
    return this.users.find(user => user.id === id);
  }

  getAllUsers(): AuthUser[] {
    return this.users.map(user => ({
      id: user.id,
      email: user.email,
    }));
  }
}

export const userStore = new UserStore();