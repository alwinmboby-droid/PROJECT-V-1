import { Activity } from 'lucide-react';

interface HomePageProps {
  onStart: () => void;
}

export function HomePage({ onStart }: HomePageProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="border-b border-gray-200 py-4 px-6">
        <div className="max-w-4xl mx-auto flex items-center gap-2">
          <Activity className="w-6 h-6" />
          <h1 className="text-xl font-semibold">CuroAI</h1>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-2xl w-full text-center">
          <div className="mb-8 flex justify-center">
            <div className="w-20 h-20 rounded-full border-2 border-black flex items-center justify-center">
              <Activity className="w-10 h-10" />
            </div>
          </div>

          <h2 className="text-4xl font-bold mb-4">SymptoScan</h2>
          <p className="text-xl text-gray-600 mb-2">Symptom Checker</p>
          <p className="text-sm text-gray-500 mb-12 max-w-xl mx-auto">
            Select your symptoms to receive possible conditions and health guidance.
            This tool is for informational purposes only.
          </p>

          <button
            onClick={onStart}
            className="bg-black text-white px-8 py-4 text-lg font-medium hover:bg-gray-800 transition-colors"
          >
            Start Symptom Check
          </button>

          <div className="mt-16 p-4 border border-gray-300 bg-gray-50">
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
