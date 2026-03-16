import { useEffect, useState } from 'react';
import { Activity, AlertTriangle, Loader2 } from 'lucide-react';

interface Result {
  name: string;
  matchScore: number;
  advice: string;
}

interface ResultsPageProps {
  symptoms: string[];
  onStartOver: () => void;
}

export function ResultsPage({ symptoms, onStartOver }: ResultsPageProps) {
  const [results, setResults] = useState<Result[]>([]);
  const [emergencyWarning, setEmergencyWarning] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const analyzeSymptoms = async () => {
      setLoading(true);
      setError(null);

      try {
        const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/check-symptoms`;
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ symptoms }),
        });

        if (!response.ok) {
          throw new Error('Failed to analyze symptoms');
        }

        const data = await response.json();
        setResults(data.results || []);
        setEmergencyWarning(data.emergencyWarning || null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    analyzeSymptoms();
  }, [symptoms]);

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
          <h2 className="text-3xl font-bold mb-2">Your Results</h2>
          <p className="text-gray-600 mb-2">
            Based on your selected symptoms: <span className="font-medium">{symptoms.join(', ')}</span>
          </p>

          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
          ) : error ? (
            <div className="p-6 border border-red-300 bg-red-50 my-6">
              <p className="text-red-800">Error: {error}</p>
            </div>
          ) : (
            <>
              {emergencyWarning && (
                <div className="p-6 border-2 border-red-600 bg-red-50 my-6">
                  <div className="flex gap-3">
                    <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-red-900 mb-2">EMERGENCY WARNING</h3>
                      <p className="text-red-800">{emergencyWarning}</p>
                    </div>
                  </div>
                </div>
              )}

              {results.length === 0 ? (
                <div className="p-6 border border-gray-300 bg-gray-50 my-6">
                  <p className="text-gray-700">
                    No matching conditions found for the selected symptoms. Please consult a healthcare professional
                    if you have concerns.
                  </p>
                </div>
              ) : (
                <div className="my-6 space-y-4">
                  <h3 className="text-xl font-semibold mb-4">Possible Conditions</h3>
                  {results.map((result, index) => (
                    <div
                      key={index}
                      className="border border-gray-300 p-6 hover:border-gray-500 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="text-lg font-semibold">{result.name}</h4>
                        <span className="text-2xl font-bold">{result.matchScore}%</span>
                      </div>
                      <div className="w-full bg-gray-200 h-2 mb-4">
                        <div
                          className="bg-black h-2"
                          style={{ width: `${result.matchScore}%` }}
                        ></div>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">{result.advice}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="my-6 p-6 bg-gray-50 border border-gray-300">
                <h3 className="font-semibold mb-3">General Recommendations</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Rest and monitor your symptoms</li>
                  <li>• Stay hydrated with water and fluids</li>
                  <li>• Seek medical care if symptoms worsen or persist</li>
                  <li>• Contact a healthcare professional for personalized advice</li>
                </ul>
              </div>
            </>
          )}

          <button
            onClick={onStartOver}
            className="w-full bg-black text-white py-4 text-lg font-medium hover:bg-gray-800 transition-colors mb-8"
          >
            Start New Check
          </button>

          <div className="p-4 border border-gray-300 bg-gray-50">
            <p className="text-xs text-gray-700 leading-relaxed">
              <strong>Disclaimer:</strong> This tool is for informational purposes only and does not provide medical diagnosis.
              Always consult a healthcare professional for medical advice, diagnosis, or treatment.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
