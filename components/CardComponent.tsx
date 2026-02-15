
import React from 'react';
import { Card, Rarity } from '../types';
import { RARITY_CONFIG, MUTATIONS } from '../constants';

interface CardComponentProps {
  card: Card;
  ownedCount?: number;
  onClick?: () => void;
  showOwners?: boolean;
}

const CardComponent: React.FC<CardComponentProps> = ({ card, ownedCount = 0, onClick, showOwners = true }) => {
  const config = RARITY_CONFIG[card.rarity];
  const isAvailable = card.currentOwners.length < card.maxOwners;
  const mutation = card.mutation ? MUTATIONS.find(m => m.id === card.mutation) : null;

  return (
    <div 
      onClick={onClick}
      className={`relative group cursor-pointer transition-all duration-300 hover:-translate-y-2 w-64 h-80 rounded-2xl border-2 ${config.border} ${config.bg} overflow-hidden shadow-xl ${config.glow} flex flex-col`}
    >
      {/* Level Badge */}
      <div className="absolute left-2 top-2 z-30 bg-black/60 backdrop-blur-md text-[9px] font-black px-2 py-0.5 rounded-full border border-white/10 text-white">
        LVL {card.level || 1}
      </div>

      {/* Mutation Badge */}
      {mutation && (
        <div className={`absolute right-2 top-2 z-30 ${mutation.color} text-[10px] font-black drop-shadow-lg`}>
          <i className="fa-solid fa-dna mr-1"></i>{mutation.name}
        </div>
      )}

      {/* Ownership Badge */}
      {ownedCount > 1 && (
        <div className="absolute right-2 bottom-2 z-30 bg-indigo-600 text-white text-[10px] font-black w-7 h-7 rounded-full flex items-center justify-center border-2 border-slate-900 shadow-lg">
          x{ownedCount}
        </div>
      )}

      {/* Rarity Header */}
      <div className="p-3 pt-8 flex justify-between items-center z-10 bg-black/40">
        <span className={`text-[10px] font-black uppercase tracking-widest ${config.color}`}>{card.rarity}</span>
        <span className="text-[10px] text-white/50 font-mono">#{card.id.slice(-4)}</span>
      </div>

      {/* Content Area */}
      <div className="flex-grow p-5 flex flex-col justify-center text-center relative">
        <div className="absolute inset-0 card-shimmer opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
        
        <div className="mb-4">
          <i className={`fa-solid fa-sparkles text-3xl mb-3 opacity-30 ${config.color}`}></i>
          <h3 className="text-xl font-black text-white leading-tight mb-2 uppercase tracking-tight line-clamp-2">{card.name}</h3>
          <div className={`h-1 w-12 mx-auto rounded-full mb-4 ${config.color.replace('text', 'bg')}`}></div>
        </div>
        
        <p className="text-sm text-slate-300 italic leading-relaxed line-clamp-3">
          "{card.description}"
        </p>
      </div>

      {/* Footer Stats */}
      <div className="p-4 bg-black/20 mt-auto border-t border-white/5">
        <div className="flex justify-between items-center mb-3">
          <div className="flex gap-4">
            <span className="text-xs font-bold flex items-center gap-1 text-red-400">
              <i className="fa-solid fa-sword"></i> {card.stats.attack + ((card.level - 1) * 5)}
            </span>
            <span className="text-xs font-bold flex items-center gap-1 text-blue-400">
              <i className="fa-solid fa-shield"></i> {card.stats.defense + ((card.level - 1) * 5)}
            </span>
          </div>
          {showOwners && (
            <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${isAvailable ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
              {card.currentOwners.length}/{card.maxOwners}
            </span>
          )}
        </div>
        
        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
          <div 
            className={`h-full ${isAvailable ? 'bg-indigo-500' : 'bg-red-500'} transition-all duration-1000`} 
            style={{ width: `${Math.min(100, (card.currentOwners.length / card.maxOwners) * 100)}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default CardComponent;
