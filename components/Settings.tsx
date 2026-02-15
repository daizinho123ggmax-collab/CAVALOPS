
import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const Settings: React.FC<SettingsProps> = ({ isOpen, onClose, language, onLanguageChange }) => {
  if (!isOpen) return null;

  const t = translations[language];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md shadow-2xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-black text-white">{t.settings}</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <i className="fa-solid fa-times text-xl"></i>
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-500 mb-3">{t.language}</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => onLanguageChange('en')}
                className={`py-3 rounded-xl font-bold border-2 transition-all ${
                  language === 'en' ? 'border-indigo-600 bg-indigo-600/10 text-white' : 'border-slate-800 text-slate-500 hover:border-slate-700'
                }`}
              >
                English
              </button>
              <button
                onClick={() => onLanguageChange('pt')}
                className={`py-3 rounded-xl font-bold border-2 transition-all ${
                  language === 'pt' ? 'border-indigo-600 bg-indigo-600/10 text-white' : 'border-slate-800 text-slate-500 hover:border-slate-700'
                }`}
              >
                Português
              </button>
            </div>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="w-full mt-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-600/20 transition-all"
        >
          {t.close}
        </button>
      </div>
    </div>
  );
};

export default Settings;
