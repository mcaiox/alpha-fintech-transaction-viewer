import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { Transaction, CreateTransactionDto } from '../common/interfaces/transaction.interface';
import { TransactionStatus } from '../common/enums/transaction-status.enum';
import { UserRole } from '../common/enums/user-role.enum';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class TransactionsService {
  private transactions: Transaction[] = [
    {
      id: '1',
      amount: 1000.00,
      currency: 'USD',
      description: 'Client payment for Q1 services',
      status: TransactionStatus.PENDING,
      createdBy: '1', // Inputter
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15'),
    },
    {
      id: '2',
      amount: 2500.50,
      currency: 'EUR',
      description: 'International wire transfer',
      status: TransactionStatus.APPROVED,
      createdBy: '1', // Inputter
      approvedBy: '2', // Approver
      createdAt: new Date('2024-01-14'),
      updatedAt: new Date('2024-01-14'),
      approvedAt: new Date('2024-01-14'),
    },
    {
      id: '3',
      amount: 500.00,
      currency: 'GBP',
      description: 'Monthly subscription payment',
      status: TransactionStatus.REJECTED,
      createdBy: '1', // Inputter
      approvedBy: '2', // Approver
      createdAt: new Date('2024-01-13'),
      updatedAt: new Date('2024-01-13'),
      approvedAt: new Date('2024-01-13'),
    },
  ];

  async findAll(userRole: UserRole): Promise<Transaction[]> {
    // All roles can view transactions, but with different filtering
    return this.transactions;
  }

  async create(createTransactionDto: CreateTransactionDto, userId: string): Promise<Transaction> {
    const transaction: Transaction = {
      id: uuidv4(),
      ...createTransactionDto,
      status: TransactionStatus.PENDING,
      createdBy: userId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.transactions.push(transaction);
    return transaction;
  }

  async approve(id: string, approverId: string): Promise<Transaction> {
    const transaction = this.transactions.find(t => t.id === id);
    
    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    if (transaction.status !== TransactionStatus.PENDING) {
      throw new ForbiddenException('Only pending transactions can be approved');
    }

    transaction.status = TransactionStatus.APPROVED;
    transaction.approvedBy = approverId;
    transaction.approvedAt = new Date();
    transaction.updatedAt = new Date();

    return transaction;
  }

  async findById(id: string): Promise<Transaction> {
    const transaction = this.transactions.find(t => t.id === id);
    
    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    return transaction;
  }
} 