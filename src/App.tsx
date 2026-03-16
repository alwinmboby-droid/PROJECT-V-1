import { useState } from 'react';
import { HomePage } from './components/HomePage';
import { SymptomPage } from './components/SymptomPage';
import { ResultsPage } from './components/ResultsPage';

type Page = 'home' | 'symptoms' | 'results';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const handleStart = () => {
    setCurrentPage('symptoms');
  };

  const handleAnalyze = (symptoms: string[]) => {
    setSelectedSymptoms(symptoms);
    setCurrentPage('results');
  };

  const handleStartOver = () => {
    setSelectedSymptoms([]);
    setCurrentPage('home');
  };

  const handleBack = () => {
    setCurrentPage('home');
  };

  return (
    <>
      {currentPage === 'home' && <HomePage onStart={handleStart} />}
      {currentPage === 'symptoms' && (
        <SymptomPage onAnalyze={handleAnalyze} onBack={handleBack} />
      )}
      {currentPage === 'results' && (
        <ResultsPage symptoms={selectedSymptoms} onStartOver={handleStartOver} />
      )}
    </>
  );
}

export default App;
