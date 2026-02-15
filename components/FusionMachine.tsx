
import React, { useState } from 'react';
import { Card, Language } from '../types';
import { translations } from '../translations';
import CardComponent from './CardComponent';

interface FusionMachineProps {
  inventory: Card[];
  language: Language;
  onFuse: (targetId: string, sacrificeIds: string[]) => void;
}

const FusionMachine: React.FC<FusionMachineProps> = ({ inventory, language, onFuse }) => {
  const t = translations[language];
  const [targetId, setTargetId] = useState<string | null>(null);
  const [sacrificeIds, setSacrificeIds] = useState<string[]>([]);

  const targetCard = inventory.find(c => c.id === targetId);
  
  const handleSelectTarget = (id: string) => {
    if (sacrificeIds.includes(id)) return;
    setTargetId(id);
    setSacrificeIds([]); // Reset sacrifice on target change
  };

  const toggleSacrifice = (id: string) => {
    if (id === targetId) return;
    const card = inventory.find(c => c.id === id);
    if (!targetCard || card?.level !== targetCard.level) return;

    if (sacrificeIds.includes(id)) {
      setSacrificeIds(prev => prev.filter(i => i !== id));
    } else {
      if (sacrificeIds.length < 10) {
        setSacrificeIds(prev => [...prev, id]);
      }
    }
  };

  const luck = sacrificeIds.length * 10;
  const sameLevelCards = inventory.filter(c => c.id !== targetId && c.level === targetCard?.level);

  return (
    <div className="py-6 space-y-12">
      <div className="bg-slate-900 border border-white/5 rounded-[3rem] p-12 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-indigo-500/5 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-indigo-500/10 rounded-full animate-spin-slow"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-12">
          <div className="text-center space-y-2">
            <h2 className="text-5xl font-black text-white tracking-tighter uppercase">{t.fusion}</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">{t.mutate} Cards for Ultimate Value</p>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-center gap-16 w-full">
            {/* Target Card Slot */}
            <div className="space-y-6 flex flex-col items-center">
              <p className="text-xs font-black text-indigo-400 uppercase tracking-widest">Main Subject</p>
              <div className={`w-72 h-96 border-4 rounded-[2rem] flex items-center justify-center transition-all ${targetCard ? 'border-indigo-500 shadow-2xl shadow-indigo-500/20' : 'border-dashed border-white/10'}`}>
                {targetCard ? (
                  <div className="scale-110">
                    <CardComponent card={targetCard} showOwners={false} />
                  </div>
                ) : (
                  <i className="fa-solid fa-dna text-6xl text-white/5"></i>
                )}
              </div>
              <button 
                onClick={() => setTargetId(null)}
                className={`text-xs font-black uppercase text-slate-500 hover:text-white transition-all ${!targetId && 'opacity-0 pointer-events-none'}`}
              >
                Clear Subject
              </button>
            </div>

            {/* Fusion Stats & Button */}
            <div className="flex flex-col items-center gap-8 bg-black/40 p-10 rounded-[2.5rem] border border-white/5 min-w-[320px]">
              <div className="text-center">
                <p className="text-sm font-black text-slate-500 uppercase tracking-widest mb-2">{t.luck}</p>
                <div className="text-6xl font-black text-white">{luck}%</div>
              </div>

              <div className="w-full space-y-4">
                <div className="h-4 bg-white/5 rounded-full overflow-hidden border border-white/10">
                  <div className="h-full bg-gradient-to-r from-indigo-600 to-fuchsia-600 transition-all duration-500" style={{ width: `${luck}%` }}></div>
                </div>
                <p className="text-[10px] text-center text-slate-500 uppercase font-black leading-tight">
                  {sacrificeIds.length === 0 ? t.missingLevelMatch : `${sacrificeIds.length}/10 ${t.sacrifice}s`}
                </p>
              </div>

              <button 
                disabled={sacrificeIds.length === 0}
                onClick={() => onFuse(targetId!, sacrificeIds)}
                className="w-full py-6 bg-white text-black rounded-2xl font-black text-xl uppercase tracking-tighter hover:bg-indigo-50 disabled:opacity-50 disabled:grayscale transition-all shadow-2xl active:scale-95"
              >
                {t.startFusion}
              </button>
            </div>

            {/* Sacrifice Pit */}
            <div className="space-y-6 flex flex-col items-center">
              <p className="text-xs font-black text-rose-500 uppercase tracking-widest">{t.sacrifice} Pit</p>
              <div className="grid grid-cols-2 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="w-24 h-24 border-2 border-dashed border-rose-500/20 rounded-2xl flex items-center justify-center">
                    {sacrificeIds[i] ? (
                      <i className="fa-solid fa-skull-crossbones text-rose-500 animate-pulse"></i>
                    ) : (
                      <i className="fa-solid fa-circle-plus text-white/5"></i>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-[10px] font-black text-slate-600 uppercase">Limit: 10 per fusion</p>
            </div>
          </div>
        </div>
      </div>

      {/* Selector List */}
      <div className="space-y-8">
        <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Available for Fusion</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {!targetId ? (
            inventory.map(card => (
              <div key={card.id} onClick={() => handleSelectTarget(card.id)} className="scale-90 transition-transform hover:scale-95">
                <CardComponent card={card} showOwners={false} />
              </div>
            ))
          ) : (
            sameLevelCards.map(card => (
              <div 
                key={card.id} 
                onClick={() => toggleSacrifice(card.id)} 
                className={`scale-90 transition-all hover:scale-95 relative ${sacrificeIds.includes(card.id) ? 'ring-4 ring-rose-500 rounded-2xl' : ''}`}
              >
                {sacrificeIds.includes(card.id) && (
                  <div className="absolute inset-0 bg-rose-500/20 z-40 flex items-center justify-center rounded-2xl">
                    <i className="fa-solid fa-skull-crossbones text-4xl text-white drop-shadow-lg"></i>
                  </div>
                )}
                <CardComponent card={card} showOwners={false} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default FusionMachine;
