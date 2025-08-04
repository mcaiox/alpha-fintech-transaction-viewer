import { TransactionStatus } from '../enums/transaction-status.enum';

export interface Transaction {
  id: string;
  amount: number;
  currency: string;
  description: string;
  status: TransactionStatus;
  createdBy: string;
  approvedBy?: string;
  createdAt: Date;
  updatedAt: Date;
  approvedAt?: Date;
}

export interface CreateTransactionDto {
  amount: number;
  currency: string;
  description: string;
} 