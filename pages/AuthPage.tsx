
import React, { useState } from 'react';
import { Leaf, Mail, Lock, User, ArrowRight, Github } from 'lucide-react';
import { User as UserType } from '../types';

const AuthPage: React.FC<{ onLogin: (u: UserType) => void }> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('rahul@example.com');
  const [password, setPassword] = useState('password123');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation
    onLogin({
      id: 'u1',
      name: isLogin ? 'Rahul Kumar' : 'New User',
      email: email,
      role: 'CITIZEN',
      ecoPoints: 450,
      totalRecycledKg: 12.5,
      avatar: 'https://picsum.photos/seed/rahul/200'
    });
  };

  return (
    <div className="min-h-screen flex bg-white font-inter">
      {/* Left: Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 mb-8 bg-green-50 px-4 py-2 rounded-2xl border border-green-100">
              <Leaf className="text-green-600" size={24} />
              <span className="font-black text-2xl text-gray-900 tracking-tight">EcoCollect</span>
            </div>
            <h1 className="text-4xl font-black text-gray-900 mb-2">
              {isLogin ? 'Welcome Back' : 'Join the Movement'}
            </h1>
            <p className="text-gray-500">
              {isLogin 
                ? 'Sign in to track your recycling progress and rewards.' 
                : 'Create an account to start your sustainability journey in Chennai.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-gray-50 border-none rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
              </div>
            )}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@email.com"
                  className="w-full bg-gray-50 border-none rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm font-bold text-gray-700">Password</label>
                {isLogin && <a href="#" className="text-xs text-green-600 font-bold hover:underline">Forgot?</a>}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-gray-50 border-none rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
            </div>
            <button 
              type="submit" 
              className="w-full bg-green-600 text-white font-black py-4 rounded-2xl hover:bg-green-700 transition-all shadow-xl shadow-green-100 flex items-center justify-center gap-2"
            >
              {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={20} />
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-gray-400 font-bold">Or continue with</span></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 border border-gray-200 py-3 rounded-2xl hover:bg-gray-50 transition-colors font-bold text-gray-700">
              <img src="https://www.google.com/favicon.ico" className="w-5 h-5" /> Google
            </button>
            <button className="flex items-center justify-center gap-2 border border-gray-200 py-3 rounded-2xl hover:bg-gray-50 transition-colors font-bold text-gray-700">
              <Github className="w-5 h-5" /> Github
            </button>
          </div>

          <p className="text-center text-sm text-gray-500">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-green-600 font-black hover:underline"
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>

      {/* Right: Decor (Hidden on mobile) */}
      <div className="hidden lg:flex flex-1 bg-green-900 items-center justify-center p-12 overflow-hidden relative">
        <div className="relative z-10 space-y-8 text-center max-w-lg">
          <div className="inline-flex p-4 rounded-3xl bg-green-800/50 backdrop-blur border border-green-700 mb-8">
            <Leaf className="text-green-400" size={64} />
          </div>
          <h2 className="text-5xl font-black text-white leading-tight">Join Chennai's Green Revolution</h2>
          <p className="text-green-200 text-lg">Every old phone, laptop, and cable recycled helps keep our beautiful city clean and sustainable with EcoCollect.</p>
          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-green-800">
            <div><p className="text-3xl font-black text-white">50k</p><p className="text-xs text-green-400 font-bold uppercase">Users</p></div>
            <div><p className="text-3xl font-black text-white">150t</p><p className="text-xs text-green-400 font-bold uppercase">Waste</p></div>
            <div><p className="text-3xl font-black text-white">1.2m</p><p className="text-xs text-green-400 font-bold uppercase">Points</p></div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-800 rounded-full filter blur-[120px] opacity-30 -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-800 rounded-full filter blur-[120px] opacity-30 -ml-20 -mb-20"></div>
      </div>
    </div>
  );
};

export default AuthPage;
