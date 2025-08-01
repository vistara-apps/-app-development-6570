import React from 'react';
import { Brain, BarChart, TrendingUp, FileText } from 'lucide-react';

export const LoadingScreen: React.FC = () => {
  const steps = [
    { icon: FileText, label: 'Processing financial data', delay: '0s' },
    { icon: BarChart, label: 'Analyzing industry benchmarks', delay: '1s' },
    { icon: TrendingUp, label: 'Identifying growth opportunities', delay: '2s' },
    { icon: Brain, label: 'Generating strategic recommendations', delay: '3s' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Analyzing Your Business
          </h2>
          <p className="text-gray-600">
            Our AI is crafting your personalized strategy report...
          </p>
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow-sm border border-gray-100 fade-in"
              style={{ animationDelay: step.delay }}
            >
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <step.icon className="w-5 h-5 text-primary-600" />
              </div>
              <span className="text-gray-700 font-medium">{step.label}</span>
              <div className="ml-auto">
                <div className="w-5 h-5 border-2 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary-600 h-2 rounded-full progress-bar" style={{ width: '75%' }}></div>
          </div>
          <p className="text-center text-sm text-gray-600 mt-2">
            Estimated completion: 30 seconds
          </p>
        </div>
      </div>
    </div>
  );
};