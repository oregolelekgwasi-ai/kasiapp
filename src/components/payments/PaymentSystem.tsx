import React, { useState } from 'react';
import { Tournament, Match } from '../../types';
import { Wallet, CreditCard, Smartphone, CheckCircle, AlertCircle, Clock } from 'lucide-react';

interface PaymentSystemProps {
  tournaments: Tournament[];
  matches: Match[];
  onProcessPayment: (id: string, amount: number, type: 'tournament' | 'match') => void;
}

export const PaymentSystem: React.FC<PaymentSystemProps> = ({
  tournaments,
  matches,
  onProcessPayment,
}) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'coinbase' | 'metamask' | 'card'>('coinbase');
  const [processingPayment, setProcessingPayment] = useState<string | null>(null);

  const pendingPayments = [
    ...tournaments.map(t => ({
      id: t.id,
      type: 'tournament' as const,
      name: t.name,
      amount: t.entryFee,
      description: 'Tournament entry fee',
      status: 'pending' as const,
    })),
    ...matches.filter(m => m.paymentStatus === 'pending').map(m => ({
      id: m.id,
      type: 'match' as const,
      name: `Match at ${m.venue}`,
      amount: 50, // Mock match fee
      description: 'Match participation fee',
      status: m.paymentStatus,
    })),
  ];

  const completedPayments = matches.filter(m => m.paymentStatus === 'confirmed').map(m => ({
    id: m.id,
    type: 'match' as const,
    name: `Match at ${m.venue}`,
    amount: 50,
    description: 'Match participation fee',
    status: m.paymentStatus,
  }));

  const handlePayment = async (id: string, amount: number, type: 'tournament' | 'match') => {
    setProcessingPayment(id);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onProcessPayment(id, amount, type);
    setProcessingPayment(null);
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'coinbase': return <Wallet className="w-5 h-5" />;
      case 'metamask': return <Smartphone className="w-5 h-5" />;
      case 'card': return <CreditCard className="w-5 h-5" />;
      default: return <Wallet className="w-5 h-5" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'failed': return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'pending': return <Clock className="w-5 h-5 text-yellow-500" />;
      default: return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment System</h1>
        <p className="text-gray-600 mb-8">Secure blockchain-based payments for transparency</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Payment Methods */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h2>
          
          <div className="space-y-3">
            <button
              onClick={() => setSelectedPaymentMethod('coinbase')}
              className={`w-full flex items-center p-4 border-2 rounded-lg transition-all ${
                selectedPaymentMethod === 'coinbase'
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Wallet className="w-8 h-8 mr-4 text-orange-500" />
              <div className="text-left">
                <div className="font-medium text-gray-900">Coinbase Wallet</div>
                <div className="text-sm text-gray-600">Secure crypto payments</div>
              </div>
            </button>
            
            <button
              onClick={() => setSelectedPaymentMethod('metamask')}
              className={`w-full flex items-center p-4 border-2 rounded-lg transition-all ${
                selectedPaymentMethod === 'metamask'
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Smartphone className="w-8 h-8 mr-4 text-orange-400" />
              <div className="text-left">
                <div className="font-medium text-gray-900">MetaMask</div>
                <div className="text-sm text-gray-600">Web3 wallet integration</div>
              </div>
            </button>
            
            <button
              onClick={() => setSelectedPaymentMethod('card')}
              className={`w-full flex items-center p-4 border-2 rounded-lg transition-all ${
                selectedPaymentMethod === 'card'
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <CreditCard className="w-8 h-8 mr-4 text-blue-500" />
              <div className="text-left">
                <div className="font-medium text-gray-900">Credit/Debit Card</div>
                <div className="text-sm text-gray-600">Traditional payment method</div>
              </div>
            </button>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-medium text-blue-900 mb-2">Blockchain Benefits</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Transparent transaction records</li>
              <li>• Prevents corruption and fraud</li>
              <li>• Immutable payment history</li>
              <li>• Instant verification</li>
            </ul>
          </div>
        </div>

        {/* Pending Payments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Payments</h2>
          
          {pendingPayments.length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
              <p className="text-gray-600">No pending payments</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingPayments.map((payment) => (
                <div key={payment.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-medium text-gray-900">{payment.name}</h3>
                      <p className="text-sm text-gray-600">{payment.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg text-gray-900">R{payment.amount}</div>
                      <div className="flex items-center justify-end mt-1">
                        {getStatusIcon(payment.status)}
                        <span className="text-xs text-gray-600 ml-1 capitalize">{payment.status}</span>
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handlePayment(payment.id, payment.amount, payment.type)}
                    disabled={processingPayment === payment.id}
                    className="w-full flex items-center justify-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {processingPayment === payment.id ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    ) : (
                      getPaymentMethodIcon(selectedPaymentMethod)
                    )}
                    <span className="ml-2">
                      {processingPayment === payment.id ? 'Processing...' : 'Pay Now'}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Payment History */}
      <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment History</h2>
        
        {completedPayments.length === 0 ? (
          <p className="text-gray-600 text-center py-4">No completed payments yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Transaction</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Amount</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Method</th>
                </tr>
              </thead>
              <tbody>
                {completedPayments.map((payment) => (
                  <tr key={payment.id} className="border-b border-gray-100">
                    <td className="py-3 px-4">
                      <div className="font-medium text-gray-900">{payment.name}</div>
                      <div className="text-sm text-gray-600">{payment.description}</div>
                    </td>
                    <td className="py-3 px-4 font-medium">R{payment.amount}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center">
                        {getStatusIcon(payment.status)}
                        <span className="ml-2 text-sm capitalize text-green-600">Confirmed</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center">
                        {getPaymentMethodIcon(selectedPaymentMethod)}
                        <span className="ml-2 text-sm capitalize">{selectedPaymentMethod}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};