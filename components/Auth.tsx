
import React, { useState } from 'react';
import { User, Language } from '../types';
import { translations } from '../translations';

interface AuthProps {
  onLogin: (user: User) => void;
  users: User[];
  onRegister: (user: User) => void;
  language: Language;
}

const Auth: React.FC<AuthProps> = ({ onLogin, users, onRegister, language }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', password: '' });
  const t = translations[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      const user = users.find(u => u.username === formData.username && u.password === formData.password);
      if (user) {
        onLogin(user);
      } else {
        alert(language === 'en' ? 'Invalid credentials' : 'Credenciais inválidas');
      }
    } else {
      if (users.some(u => u.username === formData.username)) {
        alert(language === 'en' ? 'User already exists' : 'Usuário já existe');
        return;
      }
      
      const isHero = formData.username.toLowerCase() === 'hero';
      const newUser: User = {
        id: `user-${Date.now()}`,
        username: formData.username,
        password: formData.password,
        isAdmin: isHero,
        inventory: [],
        coins: 5000,
        language: language
      };
      
      onRegister(newUser);
      onLogin(newUser);
    }
  };

  return (
    <div className="max-w-md mx-auto py-20 px-4">
      <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 p-10 rounded-[2.5rem] shadow-2xl">
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-600/40">
            <i className="fa-solid fa-cards-blank text-3xl"></i>
          </div>
        </div>
        
        <h2 className="text-3xl font-black text-white mb-2 text-center">
          {isLogin ? t.loginToAccount : t.createAccount}
        </h2>
        <p className="text-slate-500 text-center mb-10 text-sm">
          {isLogin ? t.dontHaveAccount : t.alreadyHaveAccount} 
          <button onClick={() => setIsLogin(!isLogin)} className="text-indigo-400 font-bold ml-1 hover:underline">
            {isLogin ? t.register : t.login}
          </button>
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 ml-1">{t.username}</label>
            <input 
              type="text" required
              value={formData.username}
              onChange={e => setFormData({...formData, username: e.target.value})}
              className="w-full bg-slate-800/50 border border-white/5 rounded-2xl p-4 text-white outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600"
              placeholder="mythic_hero"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 ml-1">{t.password}</label>
            <input 
              type="password" required
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
              className="w-full bg-slate-800/50 border border-white/5 rounded-2xl p-4 text-white outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-lg transition-all shadow-lg shadow-indigo-600/30 active:scale-[0.98]">
            {isLogin ? t.login : t.register}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Auth;
