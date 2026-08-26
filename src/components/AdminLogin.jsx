import React, { useState } from 'react';
import { ShieldCheck, Lock, User, KeyRound, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    const res = login(username, password);
    if (!res.success) {
      setErrorMessage(res.message);
    }
  };

  const autofillCredentials = () => {
    setUsername('ANAISABEL');
    setPassword('ANAISABEL2026');
  };

  return (
    <div className="max-w-md mx-auto my-12 glass-panel p-8 rounded-3xl border border-white/20 shadow-2xl bg-slate-900 text-white space-y-6 animate-in fade-in">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-0.5 shadow-xl shadow-amber-500/20 mx-auto flex items-center justify-center animate-pulse-glow">
          <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
            <Lock className="w-8 h-8 text-amber-400" />
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
          <ShieldCheck className="w-3.5 h-3.5" /> Acceso Restringido
        </span>

        <h2 className="text-2xl font-black text-white font-heading">
          Panel de Administración
        </h2>
        <p className="text-xs text-slate-400">
          Ingresa tus credenciales autorizadas de administrador para acceder.
        </p>
      </div>

      {/* Error Alert */}
      {errorMessage && (
        <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Usuario de Administrador:</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              required
              placeholder="ANAISABEL"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-slate-950 border border-white/15 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white uppercase focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Contraseña Privada:</label>
          <div className="relative">
            <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="password"
              required
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-white/15 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 hover:from-amber-600 hover:to-purple-700 text-slate-950 font-black text-xs shadow-xl flex items-center justify-center gap-2 transition transform hover:scale-[1.02]"
        >
          <span>Iniciar Sesión en el Panel</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Quick Helper Button */}
      <div className="pt-2 border-t border-white/10 text-center">
        <button
          type="button"
          onClick={autofillCredentials}
          className="text-[11px] text-amber-300 hover:text-amber-200 underline font-medium flex items-center justify-center gap-1 mx-auto"
        >
          <Sparkles className="w-3 h-3" />
          Autocompletar como ANAISABEL / ANAISABEL2026
        </button>
      </div>

    </div>
  );
}
