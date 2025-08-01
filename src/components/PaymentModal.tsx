import React, { useState } from 'react';
import { X, CreditCard, CheckCircle, AlertCircle } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface PaymentModalProps {
  onSuccess: () => void;
  onClose: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ onSuccess, onClose }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { createSession } = usePaymentContext();

  const handlePayment = async () => {
    try {
      setIsProcessing(true);
      setError(null);
      
      await createSession();
      
      // Simulate payment success
      setTimeout(() => {
        setIsProcessing(false);
        onSuccess();
      }, 2000);
    } catch (err) {
      setIsProcessing(false);
      setError(err instanceof Error ? err.message : 'Payment failed. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Complete Your Purchase</h3>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-6">
          <div className="bg-primary-50 rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Strategy Report</span>
              <span className="font-semibold text-gray-900">$497</span>
            </div>
          </div>
          
          <div className="text-sm text-gray-600">
            <div className="flex items-start space-x-2 mb-2">
              <CheckCircle className="w-4 h-4 text-success-500 mt-0.5 flex-shrink-0" />
              <span>Complete financial analysis</span>
            </div>
            <div className="flex items-start space-x-2 mb-2">
              <CheckCircle className="w-4 h-4 text-success-500 mt-0.5 flex-shrink-0" />
              <span>Industry benchmarking report</span>
            </div>
            <div className="flex items-start space-x-2 mb-2">
              <CheckCircle className="w-4 h-4 text-success-500 mt-0.5 flex-shrink-0" />
              <span>Prioritized strategy recommendations</span>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 text-success-500 mt-0.5 flex-shrink-0" />
              <span>Implementation timeline and action plan</span>
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-2">
            <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
            <span className="text-red-700 text-sm">{error}</span>
          </div>
        )}

        <div className="space-y-4">
          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Processing Payment...</span>
              </>
            ) : (
              <>
                <CreditCard className="w-5 h-5" />
                <span>Pay $497 with Crypto</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-4 text-xs text-gray-600 text-center">
          <p>Secure payment powered by Web3</p>
          <p className="mt-1">Your payment is processed securely using blockchain technology</p>
        </div>
      </div>
    </div>
  );
};