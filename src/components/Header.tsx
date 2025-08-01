import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { ArrowLeft, Brain, TrendingUp } from 'lucide-react';

interface HeaderProps {
  onBackToStart: () => void;
  showBackButton: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onBackToStart, showBackButton }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            {showBackButton && (
              <button
                onClick={onBackToStart}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-primary-500 rounded-lg">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">StrategyGPT</h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <TrendingUp className="w-4 h-4" />
                <span>AI-Powered Strategy</span>
              </div>
              <div className="text-primary-600 font-medium">$497 per Report</div>
            </div>
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};