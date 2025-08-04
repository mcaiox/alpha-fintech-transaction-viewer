import { Injectable } from '@nestjs/common';
import { User } from '../common/interfaces/user.interface';
import { UserRole } from '../common/enums/user-role.enum';

@Injectable()
export class UsersService {
  private readonly users: User[] = [
    {
      id: '1',
      email: 'inputter@alpha.com',
      name: 'John Inputter',
      role: UserRole.INPUTTER,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      email: 'approver@alpha.com',
      name: 'Sarah Approver',
      role: UserRole.APPROVER,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '3',
      email: 'auditor@alpha.com',
      name: 'Mike Auditor',
      role: UserRole.AUDITOR,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  async findByEmail(email: string): Promise<User | undefined> {
    return this.users.find(user => user.email === email);
  }

  async findById(id: string): Promise<User | undefined> {
    return this.users.find(user => user.id === id);
  }

  async findAll(): Promise<User[]> {
    return this.users;
  }
} 