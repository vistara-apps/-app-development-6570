import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FinancialUpload } from './components/FinancialUpload';
import { StrategyReport } from './components/StrategyReport';
import { PaymentModal } from './components/PaymentModal';
import { LoadingScreen } from './components/LoadingScreen';
import { Company, FinancialStatement, StrategyRecommendation } from './types';

function App() {
  const [currentStep, setCurrentStep] = useState<'landing' | 'upload' | 'analysis' | 'report' | 'payment'>('landing');
  const [company, setCompany] = useState<Company | null>(null);
  const [financialData, setFinancialData] = useState<FinancialStatement[]>([]);
  const [strategyReport, setStrategyReport] = useState<StrategyRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isPaid, setIsPaid] = useState(false);

  const handleGetStarted = () => {
    setCurrentStep('upload');
  };

  const handleFinancialUpload = async (companyData: Company, financial: FinancialStatement[]) => {
    setIsLoading(true);
    setCompany(companyData);
    setFinancialData(financial);
    setCurrentStep('analysis');
    
    // Simulate analysis time
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const mockReport: StrategyRecommendation[] = [
      {
        id: '1',
        title: 'Revenue Optimization Strategy',
        description: 'Implement dynamic pricing model to increase profit margins by 15-20%',
        priority: 'high',
        timeline: '3-6 months',
        companyId: companyData.id,
        details: 'Based on your financial analysis, implementing a dynamic pricing strategy could significantly improve your revenue streams...'
      },
      {
        id: '2',
        title: 'Cost Structure Optimization',
        description: 'Reduce operational costs through automation and process improvement',
        priority: 'medium',
        timeline: '6-12 months',
        companyId: companyData.id,
        details: 'Our analysis shows opportunities to reduce costs by 12-18% through strategic automation...'
      },
      {
        id: '3',
        title: 'Market Expansion Strategy',
        description: 'Enter adjacent markets to diversify revenue streams',
        priority: 'low',
        timeline: '12-18 months',
        companyId: companyData.id,
        details: 'Your financial position suggests readiness for strategic market expansion...'
      }
    ];
    
    setStrategyReport(mockReport);
    setIsLoading(false);
    setCurrentStep('report');
  };

  const handlePurchaseReport = () => {
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    setIsPaid(true);
    setShowPaymentModal(false);
  };

  const handleBackToStart = () => {
    setCurrentStep('landing');
    setCompany(null);
    setFinancialData([]);
    setStrategyReport([]);
    setIsPaid(false);
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onBackToStart={handleBackToStart} showBackButton={currentStep !== 'landing'} />
      
      <main>
        {currentStep === 'landing' && (
          <Hero onGetStarted={handleGetStarted} />
        )}
        
        {currentStep === 'upload' && (
          <FinancialUpload onUploadComplete={handleFinancialUpload} />
        )}
        
        {currentStep === 'report' && company && (
          <StrategyReport 
            company={company}
            recommendations={strategyReport}
            isPaid={isPaid}
            onPurchase={handlePurchaseReport}
          />
        )}
      </main>

      {showPaymentModal && (
        <PaymentModal 
          onSuccess={handlePaymentSuccess}
          onClose={() => setShowPaymentModal(false)}
        />
      )}
    </div>
  );
}

export default App;