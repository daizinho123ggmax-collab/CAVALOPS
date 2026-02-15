
import React, { useState } from 'react';
import { Card, Rarity, User } from '../types';
import { MUTATIONS } from '../constants';

interface AdminPanelProps {
  cards: Card[];
  users: User[];
  isShopActive: boolean;
  onAddCard: (card: Card) => void;
  onDeleteCard: (id: string) => void;
  onUpdateCard: (card: Card) => void;
  onGiftCard: (cardId: string, userId: string) => void;
  onGrantCoins: (userId: string, amount: number) => void;
  onLogout: () => void;
  onResetShop: () => void;
  onWipeCards: () => void;
  onToggleShop: (active: boolean) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  cards, users, isShopActive,
  onAddCard, onDeleteCard, onUpdateCard, onGiftCard, onGrantCoins,
  onLogout, onResetShop, onWipeCards, onToggleShop
}) => {
  const [activeTab, setActiveTab] = useState<'create' | 'list' | 'gift' | 'users' | 'system'>('create');
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [newCard, setNewCard] = useState<Partial<Card>>({
    name: '',
    description: '',
    rarity: Rarity.COMMON,
    maxOwners: 20,
    price: 500,
    stats: { attack: 10, defense: 10 }
  });

  const [giftData, setGiftData] = useState({ cardId: '', userId: '' });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const card: Card = {
      ...newCard as Card,
      id: `card-${Date.now()}`,
      currentOwners: [],
      level: 1
    };
    onAddCard(card);
    setNewCard({ name: '', description: '', rarity: Rarity.COMMON, maxOwners: 20, price: 500, stats: { attack: 10, defense: 10 } });
    alert('Nova carta registrada no sistema global!');
  };

  const handleGift = (e: React.FormEvent) => {
    e.preventDefault();
    if (!giftData.cardId || !giftData.userId) return;
    onGiftCard(giftData.cardId, giftData.userId);
    alert('Carta enviada com sucesso ao inventário do jogador!');
    setGiftData({ cardId: '', userId: '' });
  };

  return (
    <div className="max-w-6xl mx-auto bg-slate-900 border border-white/5 rounded-[2.5rem] p-8 shadow-2xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Terminal ADM</h2>
          <p className="text-indigo-500 text-xs font-bold uppercase tracking-widest">Controle de Inventário e Mercado</p>
        </div>
        <button onClick={onLogout} className="px-6 py-2 bg-red-600/10 text-red-500 hover:bg-red-600 hover:text-white rounded-xl font-black transition-all">Sair do Painel</button>
      </div>

      <div className="flex gap-2 mb-10 overflow-x-auto pb-2">
        {[
          { id: 'create', label: 'Criar Carta', icon: 'fa-plus' },
          { id: 'list', label: 'Gerenciar', icon: 'fa-table-list' },
          { id: 'gift', label: 'Dar Cartas', icon: 'fa-gift' },
          { id: 'users', label: 'Jogadores', icon: 'fa-users' },
          { id: 'system', label: 'Sistema', icon: 'fa-gears' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === tab.id ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-500 hover:text-white'}`}
          >
            <i className={`fa-solid ${tab.icon}`}></i>
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'create' && (
        <form onSubmit={handleCreate} className="max-w-2xl mx-auto space-y-6 bg-black/20 p-8 rounded-3xl border border-white/5">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-[10px] font-black text-slate-500 uppercase mb-2 block">Nome</label>
              <input type="text" required value={newCard.name} onChange={e => setNewCard({...newCard, name: e.target.value})} className="w-full bg-slate-800 p-4 rounded-xl text-white outline-none border border-white/5" placeholder="Ex: Guardião das Chamas" />
            </div>
            <div className="col-span-2">
              <label className="text-[10px] font-black text-slate-500 uppercase mb-2 block">Descrição</label>
              <textarea required value={newCard.description} onChange={e => setNewCard({...newCard, description: e.target.value})} className="w-full bg-slate-800 p-4 rounded-xl text-white outline-none border border-white/5 h-24" placeholder="Breve história da carta..." />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase mb-2 block">Raridade</label>
              <select value={newCard.rarity} onChange={e => setNewCard({...newCard, rarity: e.target.value as Rarity})} className="w-full bg-slate-800 p-4 rounded-xl text-white outline-none border border-white/5">
                {Object.values(Rarity).map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase mb-2 block">Preço (Moedas)</label>
              <input type="number" required value={newCard.price} onChange={e => setNewCard({...newCard, price: parseInt(e.target.value)})} className="w-full bg-slate-800 p-4 rounded-xl text-white outline-none border border-white/5" />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase mb-2 block">Dono Máximo (Máx 20)</label>
              <input type="number" min="1" max="20" required value={newCard.maxOwners} onChange={e => setNewCard({...newCard, maxOwners: parseInt(e.target.value)})} className="w-full bg-slate-800 p-4 rounded-xl text-white outline-none border border-white/5" />
            </div>
          </div>
          <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-black rounded-xl uppercase hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20">Registrar no Banco de Dados</button>
        </form>
      )}

      {activeTab === 'list' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cards.map(card => (
            <div key={card.id} className={`p-6 rounded-2xl border transition-all ${editingId === card.id ? 'bg-indigo-600/10 border-indigo-500/50' : 'bg-black/20 border-white/5'}`}>
              {editingId === card.id ? (
                <div className="space-y-4">
                  <div>
                    <label className="text-[8px] text-slate-500 uppercase font-bold">Nome da Carta</label>
                    <input className="w-full bg-slate-800 p-2 rounded-lg text-white font-bold" value={card.name} onChange={e => onUpdateCard({...card, name: e.target.value})} />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                       <label className="text-[8px] text-slate-500 uppercase font-bold">Preço</label>
                       <input type="number" className="w-full bg-slate-800 p-2 rounded-lg text-white" value={card.price} onChange={e => onUpdateCard({...card, price: parseInt(e.target.value)})} />
                    </div>
                    <div>
                       <label className="text-[8px] text-slate-500 uppercase font-bold">Limite de Donos (Máx 20)</label>
                       <input type="number" max="20" min="1" className="w-full bg-slate-800 p-2 rounded-lg text-white" value={card.maxOwners} onChange={e => onUpdateCard({...card, maxOwners: parseInt(e.target.value)})} />
                    </div>
                  </div>
                  <button onClick={() => setEditingId(null)} className="w-full py-2 bg-indigo-600 rounded-lg font-black text-white text-xs uppercase">Salvar Alterações</button>
                </div>
              ) : (
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-black text-white uppercase">{card.name}</h4>
                    <p className="text-amber-500 text-[10px] font-black uppercase tracking-widest">{card.rarity} • {card.price} Moedas</p>
                    <p className="text-slate-500 text-[10px] mt-2 font-bold uppercase">Donos: <span className="text-white">{card.currentOwners.length}/{card.maxOwners}</span></p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditingId(card.id)} className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition-all"><i className="fa-solid fa-pen"></i></button>
                    <button onClick={() => confirm(`Deletar ${card.name}?`) && onDeleteCard(card.id)} className="w-8 h-8 rounded-lg bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white flex items-center justify-center transition-all"><i className="fa-solid fa-trash"></i></button>
                  </div>
                </div>
              )}
            </div>
          ))}
          {cards.length === 0 && <p className="col-span-full text-center text-slate-600 py-20 font-black uppercase tracking-widest">Nenhuma carta registrada.</p>}
        </div>
      )}

      {activeTab === 'gift' && (
        <form onSubmit={handleGift} className="max-w-md mx-auto space-y-6 bg-black/20 p-8 rounded-3xl border border-white/5">
           <h3 className="text-white font-black uppercase text-center mb-2">Presentear Jogador</h3>
           <div>
              <label className="text-[10px] font-black text-slate-500 uppercase mb-2 block">Carta Alvo</label>
              <select required value={giftData.cardId} onChange={e => setGiftData({...giftData, cardId: e.target.value})} className="w-full bg-slate-800 p-4 rounded-xl text-white outline-none border border-white/5">
                <option value="">Selecione uma carta...</option>
                {cards.map(c => <option key={c.id} value={c.id}>{c.name} ({c.rarity})</option>)}
              </select>
           </div>
           <div>
              <label className="text-[10px] font-black text-slate-500 uppercase mb-2 block">Jogador Destinatário</label>
              <select required value={giftData.userId} onChange={e => setGiftData({...giftData, userId: e.target.value})} className="w-full bg-slate-800 p-4 rounded-xl text-white outline-none border border-white/5">
                <option value="">Selecione um jogador...</option>
                {users.map(u => <option key={u.id} value={u.id}>{u.username}</option>)}
              </select>
           </div>
           <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-black rounded-xl uppercase hover:bg-indigo-700 transition-all">Enviar Carta Agora</button>
        </form>
      )}

      {activeTab === 'users' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {users.map(u => (
            <div key={u.id} className="bg-black/20 border border-white/5 p-6 rounded-2xl flex justify-between items-center">
              <div>
                <p className="text-white font-black">{u.username} {u.isAdmin && <span className="text-red-500 text-[8px] border border-red-500/30 px-1 rounded ml-1">ADM</span>}</p>
                <p className="text-amber-500 font-bold text-xs"><i className="fa-solid fa-coins mr-1"></i>{u.coins.toLocaleString()}</p>
                <p className="text-slate-500 text-[10px] uppercase font-bold mt-1">{u.inventory.length} Cartas</p>
              </div>
              <div className="flex items-center gap-2">
                <input 
                  type="number" 
                  placeholder="+ Moedas" 
                  className="w-24 bg-slate-800 p-2 rounded-lg text-white outline-none text-xs text-center border border-white/5" 
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      onGrantCoins(u.id, parseInt((e.target as HTMLInputElement).value));
                      (e.target as HTMLInputElement).value = '';
                      alert('Saldo do jogador atualizado.');
                    }
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'system' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4">
          <div className="bg-white/5 p-8 rounded-3xl border border-white/5 text-center">
            <i className={`fa-solid ${isShopActive ? 'fa-shop text-emerald-500' : 'fa-lock text-red-500'} text-4xl mb-4`}></i>
            <h3 className="text-white font-black uppercase mb-2">Loja Global</h3>
            <p className="text-slate-500 text-[10px] mb-6 uppercase leading-relaxed">Bloqueia ou libera a compra de cartas para todos os jogadores.</p>
            <button onClick={() => onToggleShop(!isShopActive)} className={`w-full py-3 rounded-xl font-black text-xs uppercase ${isShopActive ? 'bg-red-600 hover:bg-red-700' : 'bg-emerald-600 hover:bg-emerald-700'} text-white transition-all`}>
              {isShopActive ? 'Fechar Mercado' : 'Abrir Mercado'}
            </button>
          </div>
          <div className="bg-red-900/10 p-8 rounded-3xl border border-red-500/20 text-center">
            <i className="fa-solid fa-triangle-exclamation text-red-500 text-4xl mb-4"></i>
            <h3 className="text-white font-black uppercase mb-2">Reset de Dados</h3>
            <p className="text-slate-500 text-[10px] mb-6 uppercase leading-relaxed">Apaga todos os registros de cartas e donos. Esta ação é irreversível.</p>
            <div className="flex gap-2">
              <button onClick={() => confirm('VOCÊ TEM CERTEZA? Isso limpa todos os inventários!') && onResetShop()} className="flex-grow py-3 bg-red-600/20 text-red-500 hover:bg-red-600 hover:text-white rounded-xl font-black text-xs uppercase transition-all">
                Resetar Donos
              </button>
              <button onClick={() => confirm('ISSO APAGARÁ TUDO! Continuar?') && onWipeCards()} className="flex-grow py-3 bg-red-600 text-white rounded-xl font-black text-xs uppercase hover:bg-red-700 transition-all">
                Wipe Total
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
