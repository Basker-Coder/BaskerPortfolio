import React, { useState } from 'react';
import { X, Sparkles, Loader2, Save } from 'lucide-react';
import { generateProfileFromText } from '../services/gemini';
import { ProfileData } from '../types';

interface MagicEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (data: ProfileData) => void;
}

export const MagicEditor: React.FC<MagicEditorProps> = ({ isOpen, onClose, onUpdate }) => {
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!inputText.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const newData = await generateProfileFromText(inputText);
      onUpdate(newData);
      onClose();
    } catch (err) {
      setError("Failed to generate profile. Please try again or check your API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Sparkles className="text-yellow-400" size={24} />
            <h2 className="text-xl font-bold text-white">AI Portfolio Generator</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto flex-grow">
          <p className="text-slate-400 mb-4">
            Paste your LinkedIn "About" section, Resume text, or a raw list of your experience below. 
            Gemini will magically organize it into this portfolio structure.
          </p>
          
          <textarea
            className="w-full h-64 bg-slate-800 border border-slate-700 rounded-lg p-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder-slate-600 font-mono text-sm resize-none"
            placeholder="e.g. Basker K, Senior Frontend Engineer. I specialize in React... Experience: Tech Lead at Google (2020-2023)..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />

          {error && (
            <div className="mt-4 p-3 bg-red-900/30 border border-red-800 text-red-200 rounded-lg text-sm">
              {error}
            </div>
          )}
        </div>
        
        <div className="p-6 border-t border-slate-800 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-slate-300 hover:text-white transition-colors font-medium"
          >
            Cancel
          </button>
          <button 
            onClick={handleGenerate}
            disabled={loading || !inputText.trim()}
            className="flex items-center gap-2 px-6 py-2 bg-primary hover:bg-blue-600 disabled:bg-blue-600/50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-all shadow-lg shadow-primary/25"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Generate Portfolio
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};