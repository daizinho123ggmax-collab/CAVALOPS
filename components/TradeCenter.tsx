
import React, { useState } from 'react';
import { Card, User, Trade, Language } from '../types';
import { translations } from '../translations';
import CardComponent from './CardComponent';

interface TradeCenterProps {
  currentUser: User;
  users: User[];
  cards: Card[];
  trades: Trade[];
  language: Language;
  onSendTrade: (trade: Partial<Trade>) => void;
  onAcceptTrade: (tradeId: string) => void;
  onDeclineTrade: (tradeId: string) => void;
}

const TradeCenter: React.FC<TradeCenterProps> = ({ 
  currentUser, users, cards, trades, language, onSendTrade, onAcceptTrade, onDeclineTrade 
}) => {
  const t = translations[language];
  const [activeTab, setActiveTab] = useState<'incoming' | 'sent' | 'new'>('incoming');
  const [targetUserId, setTargetUserId] = useState('');
  const [myOffer, setMyOffer] = useState<{ cards: string[], coins: number }>({ cards: [], coins: 0 });
  const [theirRequest, setTheirRequest] = useState<{ cards: string[], coins: number }>({ cards: [], coins: 0 });

  const otherUsers = users.filter(u => u.id !== currentUser.id);
  const targetUser = users.find(u => u.id === targetUserId);

  const incomingTrades = trades.filter(tr => tr.receiverId === currentUser.id && tr.status === 'pending');
  const sentTrades = trades.filter(tr => tr.senderId === currentUser.id && tr.status === 'pending');

  const myInventoryCards = cards.filter(c => currentUser.inventory.includes(c.id));
  const targetInventoryCards = targetUser ? cards.filter(c => targetUser.inventory.includes(c.id)) : [];

  const toggleMyCardSelection = (id: string) => {
    setMyOffer(prev => ({
      ...prev,
      cards: prev.cards.includes(id) ? prev.cards.filter(cid => cid !== id) : [...prev.cards, id]
    }));
  };

  const toggleTheirCardSelection = (id: string) => {
    setTheirRequest(prev => ({
      ...prev,
      cards: prev.cards.includes(id) ? prev.cards.filter(cid => cid !== id) : [...prev.cards, id]
    }));
  };

  const handleCreateTrade = () => {
    if (!targetUserId) return;
    onSendTrade({
      senderId: currentUser.id,
      receiverId: targetUserId,
      senderCardIds: myOffer.cards,
      receiverCardIds: theirRequest.cards,
      senderCoins: myOffer.coins,
      receiverCoins: theirRequest.coins,
    });
    // Reset form
    setTargetUserId('');
    setMyOffer({ cards: [], coins: 0 });
    setTheirRequest({ cards: [], coins: 0 });
    setActiveTab('sent');
  };

  const renderTradeCard = (trade: Trade, isIncoming: boolean) => {
    const partner = users.find(u => u.id === (isIncoming ? trade.senderId : trade.receiverId));
    const partnerCards = cards.filter(c => (isIncoming ? trade.senderCardIds : trade.receiverCardIds).includes(c.id));
    const myCards = cards.filter(c => (isIncoming ? trade.receiverCardIds : trade.senderCardIds).includes(c.id));
    
    return (
      <div key={trade.id} className="bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col gap-6">
        <div className="flex justify-between items-center border-b border-white/5 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-black">
              {partner?.username[0]}
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-black">{isIncoming ? 'From' : 'To'}</p>
              <p className="text-white font-bold">{partner?.username}</p>
            </div>
          </div>
          <div className="text-right">
             <p className="text-xs text-slate-500 font-mono">#{trade.id.slice(-6)}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
             <p className="text-[10px] font-black uppercase text-slate-500">{isIncoming ? t.theirOffer : t.yourOffer}</p>
             <div className="flex flex-wrap gap-2">
                {(isIncoming ? partnerCards : myCards).map(c => (
                  <div key={c.id} className="w-12 h-16 bg-slate-800 rounded-lg overflow-hidden border border-white/5" title={c.name}>
                     <img src={`https://api.dicebear.com/7.x/identicon/svg?seed=${c.id}`} alt="" />
                  </div>
                ))}
             </div>
             <p className="text-amber-400 font-bold text-sm"><i className="fa-solid fa-coins mr-1"></i>{isIncoming ? trade.senderCoins : trade.senderCoins}</p>
          </div>
          <div className="space-y-3">
             <p className="text-[10px] font-black uppercase text-slate-500">{isIncoming ? t.yourOffer : t.theirOffer}</p>
             <div className="flex flex-wrap gap-2">
                {(isIncoming ? myCards : partnerCards).map(c => (
                  <div key={c.id} className="w-12 h-16 bg-slate-800 rounded-lg overflow-hidden border border-white/5" title={c.name}>
                     <img src={`https://api.dicebear.com/7.x/identicon/svg?seed=${c.id}`} alt="" />
                  </div>
                ))}
             </div>
             <p className="text-amber-400 font-bold text-sm"><i className="fa-solid fa-coins mr-1"></i>{isIncoming ? trade.receiverCoins : trade.receiverCoins}</p>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          {isIncoming ? (
            <>
              <button onClick={() => onAcceptTrade(trade.id)} className="flex-grow py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black transition-all">{t.accept}</button>
              <button onClick={() => onDeclineTrade(trade.id)} className="flex-grow py-3 bg-red-600/20 hover:bg-red-600 text-white rounded-xl font-black transition-all">{t.decline}</button>
            </>
          ) : (
            <button onClick={() => onDeclineTrade(trade.id)} className="w-full py-3 bg-slate-800 hover:bg-red-600 text-white rounded-xl font-black transition-all">{t.cancel}</button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="py-6 space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-white tracking-tighter uppercase">{t.trading}</h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Negotiate with online players</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5">
           {(['incoming', 'sent', 'new'] as const).map(tab => (
             <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-500 hover:text-white'}`}
             >
               {tab === 'incoming' ? t.incomingTrades : tab === 'sent' ? t.sentTrades : t.sendTrade}
             </button>
           ))}
        </div>
      </div>

      {activeTab === 'new' && (
        <div className="bg-slate-900 border border-white/5 rounded-[3rem] p-10 space-y-10">
           <div className="max-w-md mx-auto">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block ml-1">{t.selectPlayer}</label>
              <select 
                value={targetUserId} 
                onChange={e => setTargetUserId(e.target.value)} 
                className="w-full bg-slate-800 border border-white/5 p-4 rounded-2xl text-white font-bold outline-none focus:ring-2 focus:ring-indigo-500/50"
              >
                <option value="">Choose User...</option>
                {otherUsers.map(u => <option key={u.id} value={u.id}>{u.username}</option>)}
              </select>
           </div>

           {targetUser && (
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* My Offer Section */}
                <div className="space-y-6">
                   <div className="flex justify-between items-center">
                      <h3 className="text-xl font-black text-white uppercase">{t.yourOffer}</h3>
                      <div className="flex items-center gap-2">
                         <i className="fa-solid fa-coins text-amber-500"></i>
                         <input 
                           type="number" 
                           value={myOffer.coins}
                           onChange={e => setMyOffer({...myOffer, coins: Math.max(0, parseInt(e.target.value) || 0)})}
                           className="bg-slate-800 w-24 p-2 rounded-lg text-sm font-bold outline-none border border-white/5"
                         />
                      </div>
                   </div>
                   <div className="h-64 overflow-y-auto bg-black/20 p-4 rounded-2xl border border-white/5 grid grid-cols-3 gap-3">
                      {myInventoryCards.map(c => (
                        <div 
                          key={c.id} 
                          onClick={() => toggleMyCardSelection(c.id)}
                          className={`cursor-pointer transition-all border-2 rounded-xl p-1 relative ${myOffer.cards.includes(c.id) ? 'border-indigo-500 bg-indigo-500/10' : 'border-transparent'}`}
                        >
                           <img src={`https://api.dicebear.com/7.x/identicon/svg?seed=${c.id}`} className="rounded-lg" alt="" />
                           <div className="text-[8px] font-black truncate text-center mt-1 text-slate-400">{c.name}</div>
                           {myOffer.cards.includes(c.id) && <div className="absolute -top-1 -right-1 bg-indigo-500 w-4 h-4 rounded-full flex items-center justify-center text-[8px]"><i className="fa-solid fa-check"></i></div>}
                        </div>
                      ))}
                   </div>
                </div>

                {/* Their Request Section */}
                <div className="space-y-6">
                   <div className="flex justify-between items-center">
                      <h3 className="text-xl font-black text-white uppercase">{t.theirOffer}</h3>
                      <div className="flex items-center gap-2">
                         <i className="fa-solid fa-coins text-amber-500"></i>
                         <input 
                           type="number" 
                           value={theirRequest.coins}
                           onChange={e => setTheirRequest({...theirRequest, coins: Math.max(0, parseInt(e.target.value) || 0)})}
                           className="bg-slate-800 w-24 p-2 rounded-lg text-sm font-bold outline-none border border-white/5"
                         />
                      </div>
                   </div>
                   <div className="h-64 overflow-y-auto bg-black/20 p-4 rounded-2xl border border-white/5 grid grid-cols-3 gap-3">
                      {targetInventoryCards.map(c => (
                        <div 
                          key={c.id} 
                          onClick={() => toggleTheirCardSelection(c.id)}
                          className={`cursor-pointer transition-all border-2 rounded-xl p-1 relative ${theirRequest.cards.includes(c.id) ? 'border-fuchsia-500 bg-fuchsia-500/10' : 'border-transparent'}`}
                        >
                           <img src={`https://api.dicebear.com/7.x/identicon/svg?seed=${c.id}`} className="rounded-lg" alt="" />
                           <div className="text-[8px] font-black truncate text-center mt-1 text-slate-400">{c.name}</div>
                           {theirRequest.cards.includes(c.id) && <div className="absolute -top-1 -right-1 bg-fuchsia-500 w-4 h-4 rounded-full flex items-center justify-center text-[8px]"><i className="fa-solid fa-check"></i></div>}
                        </div>
                      ))}
                   </div>
                </div>

                <div className="lg:col-span-2 pt-6">
                   <button 
                    onClick={handleCreateTrade}
                    disabled={myOffer.cards.length === 0 && myOffer.coins === 0 && theirRequest.cards.length === 0 && theirRequest.coins === 0}
                    className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-2xl font-black text-lg shadow-xl shadow-indigo-600/20 active:scale-95 transition-all uppercase"
                   >
                     {t.sendTrade}
                   </button>
                </div>
             </div>
           )}
        </div>
      )}

      {(activeTab === 'incoming' || activeTab === 'sent') && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {(activeTab === 'incoming' ? incomingTrades : sentTrades).map(tr => renderTradeCard(tr, activeTab === 'incoming'))}
           {(activeTab === 'incoming' ? incomingTrades : sentTrades).length === 0 && (
             <div className="col-span-full py-20 text-center text-slate-700">
                <i className="fa-solid fa-comments-dollar text-6xl mb-4"></i>
                <p className="font-black uppercase tracking-widest">{t.noTrades}</p>
             </div>
           )}
        </div>
      )}
    </div>
  );
};

export default TradeCenter;
