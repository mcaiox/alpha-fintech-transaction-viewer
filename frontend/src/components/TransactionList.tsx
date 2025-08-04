import React from 'react';
import { Transaction, UserRole, TransactionStatus } from '../types';
import { CheckCircle, XCircle, Clock, DollarSign } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  userRole?: UserRole;
  onApprove: (id: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ 
  transactions, 
  userRole, 
  onApprove 
}) => {
  const getStatusIcon = (status: TransactionStatus) => {
    switch (status) {
      case TransactionStatus.APPROVED:
        return <CheckCircle className="h-5 w-5 text-success-600" />;
      case TransactionStatus.REJECTED:
        return <XCircle className="h-5 w-5 text-danger-600" />;
      case TransactionStatus.PENDING:
        return <Clock className="h-5 w-5 text-warning-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: TransactionStatus) => {
    switch (status) {
      case TransactionStatus.APPROVED:
        return 'bg-success-100 text-success-800';
      case TransactionStatus.REJECTED:
        return 'bg-danger-100 text-danger-800';
      case TransactionStatus.PENDING:
        return 'bg-warning-100 text-warning-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (transactions.length === 0) {
    return (
      <div className="text-center py-8">
        <DollarSign className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">No transactions</h3>
        <p className="mt-1 text-sm text-gray-500">
          Get started by creating a new transaction.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {transactions.map((transaction) => (
        <div
          key={transaction.id}
          className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                {getStatusIcon(transaction.status)}
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                  {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                </span>
              </div>
              
              <h3 className="text-lg font-medium text-gray-900 mb-1">
                {transaction.description}
              </h3>
              
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span className="font-medium text-gray-900">
                  {formatCurrency(transaction.amount, transaction.currency)}
                </span>
                <span>Created: {formatDate(transaction.createdAt)}</span>
                {transaction.approvedAt && (
                  <span>Approved: {formatDate(transaction.approvedAt)}</span>
                )}
              </div>
            </div>
            
            {userRole === UserRole.APPROVER && transaction.status === TransactionStatus.PENDING && (
              <button
                onClick={() => onApprove(transaction.id)}
                className="btn-success ml-4"
              >
                Approve
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionList; 