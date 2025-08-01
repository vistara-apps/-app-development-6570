import React, { useState } from 'react';
import { Upload, DollarSign, Building, TrendingUp } from 'lucide-react';
import { Company, FinancialStatement, FinancialUploadData } from '../types';

interface FinancialUploadProps {
  onUploadComplete: (company: Company, financialData: FinancialStatement[]) => void;
}

export const FinancialUpload: React.FC<FinancialUploadProps> = ({ onUploadComplete }) => {
  const [formData, setFormData] = useState<FinancialUploadData>({
    companyName: '',
    industry: '',
    revenue: '',
    expenses: '',
    assets: '',
    liabilities: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Create company data
    const company: Company = {
      id: Date.now().toString(),
      name: formData.companyName,
      industry: formData.industry,
      revenue: parseInt(formData.revenue),
      expenses: parseInt(formData.expenses),
      assets: parseInt(formData.assets),
      liabilities: parseInt(formData.liabilities)
    };

    // Create financial statement
    const financialData: FinancialStatement[] = [
      {
        id: Date.now().toString(),
        companyId: company.id,
        type: 'income',
        year: new Date().getFullYear(),
        data: {
          revenue: parseInt(formData.revenue),
          expenses: parseInt(formData.expenses),
          netIncome: parseInt(formData.revenue) - parseInt(formData.expenses)
        }
      },
      {
        id: (Date.now() + 1).toString(),
        companyId: company.id,
        type: 'balance',
        year: new Date().getFullYear(),
        data: {
          assets: parseInt(formData.assets),
          liabilities: parseInt(formData.liabilities),
          equity: parseInt(formData.assets) - parseInt(formData.liabilities)
        }
      }
    ];

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    onUploadComplete(company, financialData);
  };

  const industries = [
    'Technology',
    'Healthcare',
    'Retail',
    'Manufacturing',
    'Financial Services',
    'Real Estate',
    'Food & Beverage',
    'Professional Services',
    'Other'
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Upload className="w-8 h-8 text-primary-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Upload Your Financial Data</h2>
        <p className="text-lg text-gray-600">
          Provide your key financial metrics to receive personalized strategy recommendations
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="companyName" className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                <Building className="w-4 h-4" />
                <span>Company Name</span>
              </label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Enter your company name"
              />
            </div>

            <div>
              <label htmlFor="industry" className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                <TrendingUp className="w-4 h-4" />
                <span>Industry</span>
              </label>
              <select
                id="industry"
                name="industry"
                value={formData.industry}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">Select your industry</option>
                {industries.map(industry => (
                  <option key={industry} value={industry}>{industry}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
              <DollarSign className="w-5 h-5" />
              <span>Financial Metrics (Annual)</span>
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="revenue" className="block text-sm font-medium text-gray-700 mb-2">
                  Annual Revenue ($)
                </label>
                <input
                  type="number"
                  id="revenue"
                  name="revenue"
                  value={formData.revenue}
                  onChange={handleInputChange}
                  required
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="e.g., 1000000"
                />
              </div>

              <div>
                <label htmlFor="expenses" className="block text-sm font-medium text-gray-700 mb-2">
                  Annual Expenses ($)
                </label>
                <input
                  type="number"
                  id="expenses"
                  name="expenses"
                  value={formData.expenses}
                  onChange={handleInputChange}
                  required
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="e.g., 800000"
                />
              </div>

              <div>
                <label htmlFor="assets" className="block text-sm font-medium text-gray-700 mb-2">
                  Total Assets ($)
                </label>
                <input
                  type="number"
                  id="assets"
                  name="assets"
                  value={formData.assets}
                  onChange={handleInputChange}
                  required
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="e.g., 2000000"
                />
              </div>

              <div>
                <label htmlFor="liabilities" className="block text-sm font-medium text-gray-700 mb-2">
                  Total Liabilities ($)
                </label>
                <input
                  type="number"
                  id="liabilities"
                  name="liabilities"
                  value={formData.liabilities}
                  onChange={handleInputChange}
                  required
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="e.g., 500000"
                />
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="font-medium text-gray-900 mb-2">Data Security</h4>
            <p className="text-sm text-gray-600">
              Your financial data is encrypted and processed securely. We never store sensitive information 
              and all analysis is performed in real-time.
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <TrendingUp className="w-5 h-5" />
                <span>Generate Strategy Report</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};