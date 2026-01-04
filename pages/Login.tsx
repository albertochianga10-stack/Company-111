
import React, { useState } from 'react';
import { User, ANGOLA_PROVINCES } from '../types';
import { User as UserIcon, Lock, MapPin } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    location: 'Luanda'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.username && formData.password) {
      onLogin({
        username: formData.username,
        email: `${formData.username.toLowerCase()}@applemar.ao`,
        location: formData.location,
        isLoggedIn: true
      });
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-zinc-950">
      {/* Aesthetic gradient background mimicking the desk/lighting atmosphere */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[70%] bg-pink-600 rounded-full mix-blend-screen filter blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[70%] bg-indigo-900 rounded-full mix-blend-screen filter blur-[120px]" />
      </div>

      {/* Form Container */}
      <div className="w-full max-w-sm px-8 py-12 z-10 text-center">
        <h1 className="text-5xl font-extralight tracking-[0.2em] text-white mb-16 italic">APPLEMAR</h1>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="relative border-b border-zinc-700 pb-2 flex items-center gap-4">
            <UserIcon className="text-zinc-500" size={18} />
            <input
              type="text"
              placeholder="USERNAME"
              required
              className="bg-transparent w-full text-white placeholder-zinc-500 outline-none uppercase tracking-widest text-sm"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
            />
          </div>

          <div className="relative border-b border-zinc-700 pb-2 flex items-center gap-4">
            <div className="w-6 h-6 flex items-center justify-center bg-zinc-800 rounded-full">
              <Lock className="text-zinc-400" size={12} />
            </div>
            <input
              type="password"
              placeholder="•••••"
              required
              className="bg-transparent w-full text-white placeholder-zinc-500 outline-none tracking-[0.5em] text-sm"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <div className="relative border-b border-zinc-700 pb-2 flex items-center gap-4">
            <MapPin className="text-zinc-500" size={18} />
            <select
              className="bg-transparent w-full text-white outline-none uppercase tracking-widest text-xs appearance-none cursor-pointer"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
            >
              {ANGOLA_PROVINCES.map(prov => (
                <option key={prov} value={prov} className="bg-zinc-900">{prov}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-white text-zinc-900 py-3 mt-8 font-bold tracking-[0.2em] hover:bg-zinc-200 transition-colors uppercase text-sm rounded-sm"
          >
            LOGIN
          </button>
        </form>

        <div className="mt-12 text-zinc-500 text-[10px] tracking-widest font-light space-y-4">
          <a href="#" className="hover:text-white transition-colors">FORGOT MY PASSWORD</a>
          <div className="pt-2">
            NOT A MEMBER? <a href="#" className="text-white hover:underline underline-offset-4">REGISTER</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
