import React from 'react';
import { TrendingUp, BarChart, FileText, Zap, CheckCircle } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <div className="bg-gradient-to-br from-primary-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            McKinsey-Level Strategy
            <span className="text-primary-600 block">Powered by AI</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Upload your financials and get tailored, data-driven strategy recommendations 
            that transform your business performance. No more generic consulting advice.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button
              onClick={onGetStarted}
              className="bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg flex items-center space-x-2"
            >
              <Zap className="w-5 h-5" />
              <span>Get Your Strategy Report</span>
            </button>
            <div className="text-sm text-gray-600 flex items-center space-x-1">
              <span className="font-medium text-primary-600">$497</span>
              <span>one-time payment</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <FileText className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Financials</h3>
              <p className="text-gray-600">
                Securely upload your income statements, balance sheets, and cash flow data
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <BarChart className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Analysis</h3>
              <p className="text-gray-600">
                Advanced AI analyzes your data against industry benchmarks and trends
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <TrendingUp className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Strategic Recommendations</h3>
              <p className="text-gray-600">
                Receive actionable strategies tailored to your specific business needs
              </p>
            </div>
          </div>

          <div className="mt-16 p-8 bg-gray-900 rounded-xl text-white">
            <h3 className="text-2xl font-bold mb-6">What You Get</h3>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-success-500 mt-0.5 flex-shrink-0" />
                <span>Comprehensive financial analysis and benchmarking</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-success-500 mt-0.5 flex-shrink-0" />
                <span>3-5 prioritized strategic recommendations</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-success-500 mt-0.5 flex-shrink-0" />
                <span>Implementation timelines and action plans</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-success-500 mt-0.5 flex-shrink-0" />
                <span>Performance tracking metrics and KPIs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};