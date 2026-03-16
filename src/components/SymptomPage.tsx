import { useState } from 'react';
import { Activity, Search, X } from 'lucide-react';

interface SymptomPageProps {
  onAnalyze: (symptoms: string[]) => void;
  onBack: () => void;
}

const AVAILABLE_SYMPTOMS = [
  'fever',
  'cough',
  'headache',
  'nausea',
  'fatigue',
  'sore throat',
  'dizziness',
  'chest pain',
  'stomach pain',
  'shortness of breath',
  'sneezing',
  'severe headache',
];

export function SymptomPage({ onAnalyze, onBack }: SymptomPageProps) {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSymptoms = AVAILABLE_SYMPTOMS.filter((symptom) =>
    symptom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleAnalyze = () => {
    if (selectedSymptoms.length > 0) {
      onAnalyze(selectedSymptoms);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="border-b border-gray-200 py-4 px-6">
        <div className="max-w-4xl mx-auto flex items-center gap-2">
          <Activity className="w-6 h-6" />
          <h1 className="text-xl font-semibold">CuroAI</h1>
        </div>
      </header>

      <main className="flex-1 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="text-sm text-gray-600 hover:text-black mb-6 flex items-center gap-1"
          >
            ← Back
          </button>

          <h2 className="text-3xl font-bold mb-2">Select Your Symptoms</h2>
          <p className="text-gray-600 mb-8">
            Choose all symptoms you are currently experiencing
          </p>

          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search symptoms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 focus:outline-none focus:border-black"
            />
          </div>

          {selectedSymptoms.length > 0 && (
            <div className="mb-6 p-4 bg-gray-50 border border-gray-200">
              <h3 className="text-sm font-semibold mb-3">
                Selected Symptoms ({selectedSymptoms.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedSymptoms.map((symptom) => (
                  <button
                    key={symptom}
                    onClick={() => toggleSymptom(symptom)}
                    className="px-3 py-1 bg-black text-white text-sm flex items-center gap-2 hover:bg-gray-800 transition-colors"
                  >
                    {symptom}
                    <X className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
            {filteredSymptoms.map((symptom) => (
              <button
                key={symptom}
                onClick={() => toggleSymptom(symptom)}
                className={`p-4 border text-left transition-all ${
                  selectedSymptoms.includes(symptom)
                    ? 'border-black bg-black text-white'
                    : 'border-gray-300 hover:border-gray-500'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="capitalize">{symptom}</span>
                  <div
                    className={`w-5 h-5 border-2 flex items-center justify-center ${
                      selectedSymptoms.includes(symptom)
                        ? 'border-white bg-white'
                        : 'border-gray-400'
                    }`}
                  >
                    {selectedSymptoms.includes(symptom) && (
                      <div className="w-3 h-3 bg-black"></div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={handleAnalyze}
            disabled={selectedSymptoms.length === 0}
            className={`w-full py-4 text-lg font-medium transition-colors ${
              selectedSymptoms.length > 0
                ? 'bg-black text-white hover:bg-gray-800'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Analyze Symptoms ({selectedSymptoms.length})
          </button>

          <div className="mt-8 p-4 border border-gray-300 bg-gray-50">
            <p className="text-xs text-gray-700 leading-relaxed">
              <strong>Disclaimer:</strong> This tool is for informational purposes only and does not provide medical diagnosis.
              Always consult a healthcare professional for medical advice.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
