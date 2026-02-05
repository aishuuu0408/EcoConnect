
import React from 'react';
import { Award, Zap, History, Gift, Heart, User as UserIcon, Trophy, ExternalLink } from 'lucide-react';
import { MOCK_REWARDS } from '../constants';
import { User } from '../types';

const Rewards: React.FC<{ user: User }> = ({ user }) => {
  // Mapping relevant images for rewards
  const rewardImages = [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400", // Amazon/Shopping vibe
    "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=400", // Trees/Nature
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400"  // Coffee
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Eco-Points & Rewards</h1>
          <p className="text-gray-500">Redeem your hard-earned points for exclusive perks or charitable causes.</p>
        </div>
        <div className="bg-white border border-gray-100 rounded-3xl p-4 flex items-center gap-4 shadow-sm">
          <div className="bg-green-100 p-2.5 rounded-2xl text-green-600">
            <Zap size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">Your Balance</p>
            <p className="text-2xl font-black text-gray-900">{user.ecoPoints.toLocaleString()} <span className="text-sm font-medium text-gray-500">Points</span></p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Left Column: Redemptions */}
        <div className="lg:col-span-3 space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center group cursor-pointer hover:border-green-200 transition-all">
              <div className="w-14 h-14 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Gift size={28} />
              </div>
              <h3 className="font-bold text-gray-900">Vouchers</h3>
              <p className="text-xs text-gray-500 mt-1">Shopping & Dining</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center group cursor-pointer hover:border-green-200 transition-all">
              <div className="w-14 h-14 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Heart size={28} />
              </div>
              <h3 className="font-bold text-gray-900">Donate</h3>
              <p className="text-xs text-gray-500 mt-1">Sustainability Projects</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center group cursor-pointer hover:border-green-200 transition-all">
              <div className="w-14 h-14 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Award size={28} />
              </div>
              <h3 className="font-bold text-gray-900">Exclusive</h3>
              <p className="text-xs text-gray-500 mt-1">E-Waste Merchandise</p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Available Rewards</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {MOCK_REWARDS.map((reward, idx) => (
                <div key={reward.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                  <div className="h-40 bg-gray-100 relative group overflow-hidden">
                    <img 
                      src={rewardImages[idx] || `https://picsum.photos/seed/${reward.id}/800/400`} 
                      alt={reward.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-green-600 shadow-sm">
                      {reward.type}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="mb-2">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{reward.partner}</p>
                      <h3 className="text-lg font-bold text-gray-900">{reward.title}</h3>
                    </div>
                    <p className="text-sm text-gray-500 mb-6 flex-1 leading-relaxed">{reward.description}</p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                      <div className="flex items-center gap-2">
                        <Zap size={16} className="text-green-600" />
                        <span className="font-black text-gray-900">{reward.pointsRequired.toLocaleString()}</span>
                      </div>
                      <button 
                        disabled={user.ecoPoints < reward.pointsRequired}
                        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${user.ecoPoints >= reward.pointsRequired ? 'bg-green-600 text-white hover:bg-green-700 shadow-lg shadow-green-100' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                      >
                        {user.ecoPoints >= reward.pointsRequired ? 'Redeem Now' : 'Not Enough Points'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Leaderboard & History */}
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Trophy size={20} className="text-orange-500" /> City Leaderboard
            </h3>
            <div className="space-y-4">
              {[
                { name: 'Aditya S.', points: 8420, rank: 1 },
                { name: 'Priya R.', points: 7950, rank: 2 },
                { name: 'Me (Rahul)', points: 4500, rank: 12, current: true },
                { name: 'Suresh V.', points: 4200, rank: 13 },
                { name: 'Janani K.', points: 3800, rank: 14 },
              ].map((item, idx) => (
                <div key={idx} className={`flex items-center gap-3 p-2 rounded-xl ${item.current ? 'bg-green-50' : ''}`}>
                  <span className={`w-6 text-center text-xs font-black ${item.rank <= 3 ? 'text-orange-500' : 'text-gray-400'}`}>#{item.rank}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm truncate ${item.current ? 'font-bold text-green-700' : 'font-medium text-gray-700'}`}>{item.name}</p>
                    <p className="text-[10px] text-gray-400">{item.points.toLocaleString()} Points</p>
                  </div>
                  {item.rank <= 3 && <div className="w-2 h-2 rounded-full bg-orange-400"></div>}
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 text-sm font-bold text-gray-500 hover:text-green-600 transition-colors flex items-center justify-center gap-2">
              View All <ExternalLink size={14} />
            </button>
          </div>

          <div className="bg-gray-900 p-6 rounded-3xl text-white">
            <History size={24} className="mb-4 text-green-400" />
            <h3 className="font-bold mb-4">Recent Activity</h3>
            <div className="space-y-4">
              <div className="border-l-2 border-green-500/30 pl-4 py-1">
                <p className="text-xs text-green-400 font-bold">12 NOV 2023</p>
                <p className="text-sm font-medium">Recycled Laptop (OMR Center)</p>
                <p className="text-xs text-gray-400">+250 Points</p>
              </div>
              <div className="border-l-2 border-green-500/30 pl-4 py-1">
                <p className="text-xs text-green-400 font-bold">28 OCT 2023</p>
                <p className="text-sm font-medium">Monthly Login Bonus</p>
                <p className="text-xs text-gray-400">+50 Points</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rewards;
