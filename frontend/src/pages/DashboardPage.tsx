import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { apiService } from '../services/api';
import { Transaction, UserRole } from '../types';
import TransactionList from '../components/TransactionList';
import CreateTransactionForm from '../components/CreateTransactionForm';
import Header from '../components/Header';
import LoadingSpinner from '../components/LoadingSpinner';

const DashboardPage: React.FC = () => {
  const { user, logout } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      setIsLoading(true);
      const data = await apiService.getTransactions();
      setTransactions(data);
    } catch (err: any) {
      setError('Failed to fetch transactions');
      console.error('Error fetching transactions:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTransaction = async (transactionData: any) => {
    try {
      const newTransaction = await apiService.createTransaction(transactionData);
      setTransactions(prev => [newTransaction, ...prev]);
    } catch (err: any) {
      setError('Failed to create transaction');
      console.error('Error creating transaction:', err);
    }
  };

  const handleApproveTransaction = async (id: string) => {
    try {
      const updatedTransaction = await apiService.approveTransaction(id);
      setTransactions(prev => 
        prev.map(t => t.id === id ? updatedTransaction : t)
      );
    } catch (err: any) {
      setError('Failed to approve transaction');
      console.error('Error approving transaction:', err);
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={logout} />
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Transactions
                </h2>
                <TransactionList 
                  transactions={transactions}
                  userRole={user?.role}
                  onApprove={handleApproveTransaction}
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {user?.role === UserRole.INPUTTER && (
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Create Transaction
                  </h3>
                  <CreateTransactionForm onSubmit={handleCreateTransaction} />
                </div>
              )}
              
              {user?.role === UserRole.AUDITOR && (
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Audit Information
                  </h3>
                  <p className="text-sm text-gray-600">
                    You have read-only access to all transactions. 
                    No modifications are permitted.
                  </p>
                </div>
              )}
              
              {user?.role === UserRole.APPROVER && (
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Approval Actions
                  </h3>
                  <p className="text-sm text-gray-600">
                    You can view and approve pending transactions. 
                    Click the "Approve" button next to any pending transaction.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage; 