import React from 'react';
import { TrendingUp, Clock, AlertCircle, CheckCircle, Lock, CreditCard } from 'lucide-react';
import { Company, StrategyRecommendation } from '../types';

interface StrategyReportProps {
  company: Company;
  recommendations: StrategyRecommendation[];
  isPaid: boolean;
  onPurchase: () => void;
}

export const StrategyReport: React.FC<StrategyReportProps> = ({ 
  company, 
  recommendations, 
  isPaid, 
  onPurchase 
}) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return AlertCircle;
      case 'medium': return Clock;
      case 'low': return CheckCircle;
      default: return Clock;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Strategy Report for {company.name}
        </h2>
        <p className="text-lg text-gray-600">
          AI-powered strategic recommendations based on your financial analysis
        </p>
      </div>

      {/* Company Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Financial Overview</h3>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">
              {formatCurrency(company.revenue)}
            </div>
            <div className="text-sm text-gray-600">Annual Revenue</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {formatCurrency(company.revenue - company.expenses)}
            </div>
            <div className="text-sm text-gray-600">Net Income</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {formatCurrency(company.assets)}
            </div>
            <div className="text-sm text-gray-600">Total Assets</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {((company.revenue - company.expenses) / company.revenue * 100).toFixed(1)}%
            </div>
            <div className="text-sm text-gray-600">Profit Margin</div>
          </div>
        </div>
      </div>

      {/* Strategy Recommendations */}
      <div className="space-y-6">
        {recommendations.map((recommendation, index) => {
          const PriorityIcon = getPriorityIcon(recommendation.priority);
          const isPreview = !isPaid && index > 0; // Show first recommendation as preview

          return (
            <div 
              key={recommendation.id} 
              className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden ${
                isPreview ? 'relative' : ''
              }`}
            >
              {isPreview && (
                <div className="absolute inset-0 bg-gray-50 bg-opacity-95 flex items-center justify-center z-10">
                  <div className="text-center p-8">
                    <Lock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      Unlock Full Strategy Report
                    </h4>
                    <p className="text-gray-600 mb-4">
                      Get access to all {recommendations.length} strategic recommendations
                    </p>
                    <button
                      onClick={onPurchase}
                      className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center space-x-2 mx-auto"
                    >
                      <CreditCard className="w-5 h-5" />
                      <span>Purchase for $497</span>
                    </button>
                  </div>
                </div>
              )}

              <div className={`p-8 ${isPreview ? 'blur-sm' : ''}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-xl font-semibold text-gray-900">
                        {recommendation.title}
                      </h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(recommendation.priority)}`}>
                        {recommendation.priority.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{recommendation.description}</p>
                  </div>
                  <div className="ml-6 flex items-center space-x-2 text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{recommendation.timeline}</span>
                  </div>
                </div>

                {recommendation.details && (
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h5 className="font-medium text-gray-900 mb-2">Implementation Details</h5>
                    <p className="text-gray-700">{recommendation.details}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {!isPaid && (
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl p-8 text-white">
            <TrendingUp className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Ready to Transform Your Business?</h3>
            <p className="text-primary-100 mb-6">
              Unlock the complete strategy report with detailed implementation guides and expert insights
            </p>
            <button
              onClick={onPurchase}
              className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors inline-flex items-center space-x-2"
            >
              <CreditCard className="w-5 h-5" />
              <span>Purchase Complete Report - $497</span>
            </button>
          </div>
        </div>
      )}

      {isPaid && (
        <div className="mt-12 bg-success-50 border border-success-200 rounded-xl p-8">
          <div className="text-center">
            <CheckCircle className="w-12 h-12 text-success-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-success-900 mb-2">Payment Successful!</h3>
            <p className="text-success-700">
              You now have full access to your comprehensive strategy report. 
              Download, print, or share with your team.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};