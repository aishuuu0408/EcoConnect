
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Leaf, Award, Calendar, ChevronRight, Package, Smartphone, Monitor, Battery } from 'lucide-react';
import { User } from '../types';

const data = [
  { name: 'Jun', kg: 2.5 },
  { name: 'Jul', kg: 4.8 },
  { name: 'Aug', kg: 3.2 },
  { name: 'Sep', kg: 8.5 },
  { name: 'Oct', kg: 5.4 },
  { name: 'Nov', kg: 12.5 },
];

const Dashboard: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user.name}!</h1>
          <p className="text-gray-500">Here's your environmental impact summary for today.</p>
        </div>
        <div className="flex items-center gap-2 text-sm bg-green-50 text-green-700 px-4 py-2 rounded-full font-medium">
          <TrendingUp size={16} />
          <span>Top 5% of recyclers in Chennai this month</span>
        </div>
      </div>

      {/* Impact Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-bl-full -mr-8 -mt-8 group-hover:scale-110 transition-transform"></div>
          <div className="relative z-10 flex items-center justify-between mb-4">
            <div className="bg-green-100 p-2.5 rounded-2xl text-green-600">
              <Award size={24} />
            </div>
            <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">+12% vs last month</span>
          </div>
          <div className="relative z-10">
            <h3 className="text-sm font-medium text-gray-500">Eco-Points Balance</h3>
            <p className="text-3xl font-bold text-gray-900 mt-1">{user.ecoPoints.toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-8 -mt-8 group-hover:scale-110 transition-transform"></div>
          <div className="relative z-10 flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-2.5 rounded-2xl text-blue-600">
              <Leaf size={24} />
            </div>
          </div>
          <div className="relative z-10">
            <h3 className="text-sm font-medium text-gray-500">Total E-Waste Recycled</h3>
            <p className="text-3xl font-bold text-gray-900 mt-1">{user.totalRecycledKg} kg</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-bl-full -mr-8 -mt-8 group-hover:scale-110 transition-transform"></div>
          <div className="relative z-10 flex items-center justify-between mb-4">
            <div className="bg-orange-100 p-2.5 rounded-2xl text-orange-600">
              <Calendar size={24} />
            </div>
          </div>
          <div className="relative z-10">
            <h3 className="text-sm font-medium text-gray-500">Pending Requests</h3>
            <p className="text-3xl font-bold text-gray-900 mt-1">1 Request</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-white p-6 lg:p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-gray-900">Recycling Trends (kg)</h3>
            <select className="text-sm bg-gray-50 border-none rounded-lg px-3 py-1.5 focus:ring-green-600">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorKg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2E7D32" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2E7D32" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="kg" stroke="#2E7D32" strokeWidth={3} fillOpacity={1} fill="url(#colorKg)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sidebar / Quick Actions */}
        <div className="space-y-6">
          <div className="bg-green-900 rounded-3xl p-6 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">Ready to Recycle?</h3>
              <p className="text-green-200 text-sm mb-6">Declutter your home and save the planet. Points are awarded instantly.</p>
              <button className="bg-white text-green-900 w-full py-3 rounded-2xl font-bold hover:bg-green-50 transition-all">
                Schedule Now
              </button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-green-800 rounded-full opacity-30"></div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-gray-900 mb-4">Common Items</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                  <Smartphone size={18} />
                </div>
                <div className="flex-1 border-b border-gray-100 pb-2">
                  <p className="text-sm font-medium text-gray-700">Smartphone</p>
                  <p className="text-xs text-gray-400">50 Points / unit</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-orange-50 group-hover:text-orange-500 transition-colors">
                  <Monitor size={18} />
                </div>
                <div className="flex-1 border-b border-gray-100 pb-2">
                  <p className="text-sm font-medium text-gray-700">Laptop / Monitor</p>
                  <p className="text-xs text-gray-400">200 Points / unit</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-red-50 group-hover:text-red-500 transition-colors">
                  <Battery size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-700">Batteries (Small)</p>
                  <p className="text-xs text-gray-400">10 Points / kg</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
