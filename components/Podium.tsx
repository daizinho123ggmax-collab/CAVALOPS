
import React, { useEffect, useState } from 'react';
import { Card, Language } from '../types';
import { translations } from '../translations';
import { RARITY_CONFIG, LEVEL_UP_BASE_COST, MUTATIONS } from '../constants';
import CardComponent from './CardComponent';

interface PodiumProps {
  ownedCards: Card[];
  language: Language;
  coins: number;
  onLevelUp: (cardId: string) => void;
  onToggleFarm: (cardId: string) => void;
  onClaim: (cardId: string) => void;
}

const Podium: React.FC<PodiumProps> = ({ ownedCards, language, coins, onLevelUp, onToggleFarm, onClaim }) => {
  const t = translations[language];
  const farmingCards = ownedCards.filter(c => c.isFarming);
  const idleCards = ownedCards.filter(c => !c.isFarming);
  
  const [accumulated, setAccumulated] = useState<Record<string, number>>({});

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const newAcc: Record<string, number> = {};
      farmingCards.forEach(card => {
        if (card.lastFarmClaim) {
          const config = RARITY_CONFIG[card.rarity];
          const mutationBonus = card.mutation ? (MUTATIONS.find(m => m.id === card.mutation)?.bonus || 1) : 1;
          const levelBonus = 1 + (card.level - 1) * 0.1;
          const ratePerMin = config.farmRate * mutationBonus * levelBonus;
          const minsElapsed = (now - card.lastFarmClaim) / (60 * 1000);
          newAcc[card.id] = Math.floor(minsElapsed * ratePerMin);
        }
      });
      setAccumulated(newAcc);
    }, 1000);
    return () => clearInterval(interval);
  }, [farmingCards]);

  const getLevelUpCost = (card: Card) => {
    const cost = LEVEL_UP_BASE_COST * card.level * 1.5;
    return Math.floor(cost);
  };

  return (
    <div className="space-y-12 py-6">
      <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5">
        <h2 className="text-3xl font-black text-white mb-8 flex items-center gap-3">
          <i className="fa-solid fa-throne text-amber-500"></i> {t.podium}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {farmingCards.map(card => (
            <div key={card.id} className="flex flex-col gap-4 items-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-indigo-500/10 blur-2xl rounded-full animate-pulse"></div>
                <CardComponent card={card} showOwners={false} />
              </div>
              <div className="w-full bg-slate-800/80 p-4 rounded-2xl border border-white/5 text-center">
                <p className="text-[10px] font-black uppercase text-slate-500 mb-1">{t.totalFarmed}</p>
                <p className="text-xl font-black text-amber-400 mb-4">
                  <i className="fa-solid fa-coins mr-2"></i>{accumulated[card.id] || 0}
                </p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => onClaim(card.id)}
                    className="flex-grow py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black transition-all"
                  >
                    {t.claim}
                  </button>
                  <button 
                    onClick={() => onToggleFarm(card.id)}
                    className="px-3 py-2 bg-slate-700 hover:bg-red-600 text-white rounded-xl transition-all"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
          {farmingCards.length < 5 && (
            <div className="w-64 h-80 border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center text-slate-700">
              <i className="fa-solid fa-plus text-3xl mb-2"></i>
              <p className="text-xs font-black uppercase tracking-widest">Empty Slot</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5">
        <h2 className="text-3xl font-black text-white mb-8 flex items-center gap-3">
          <i className="fa-solid fa-arrow-up-right-dots text-indigo-400"></i> {t.levelUp}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {idleCards.map(card => (
            <div key={card.id} className="flex flex-col gap-4">
              <CardComponent card={card} showOwners={false} />
              <div className="space-y-2">
                <button 
                  onClick={() => onLevelUp(card.id)}
                  disabled={coins < getLevelUpCost(card)}
                  className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl font-black transition-all shadow-lg shadow-indigo-600/20"
                >
                  {t.levelUp} ({getLevelUpCost(card)})
                </button>
                <button 
                  onClick={() => onToggleFarm(card.id)}
                  className="w-full py-2 bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl text-xs font-black transition-all"
                >
                  {t.onPodium}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Podium;
