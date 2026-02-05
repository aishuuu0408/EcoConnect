
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Users, Truck, MapPin, TrendingUp, AlertCircle, CheckCircle, Search, Filter, MoreVertical } from 'lucide-react';

const areaData = [
  { name: 'Adyar', value: 450 },
  { name: 'T Nagar', value: 820 },
  { name: 'Velachery', value: 640 },
  { name: 'Anna Nagar', value: 710 },
  { name: 'OMR', value: 950 },
];

const COLORS = ['#2E7D32', '#388E3C', '#43A047', '#4CAF50', '#66BB6A'];

const AdminPanel: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">City Admin Hub</h1>
          <p className="text-gray-500">Real-time overview of Chennai's e-waste management metrics.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2"><Filter size={18}/> Filter</button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-green-100">Export Report</button>
        </div>
      </div>

      {/* Admin Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-2xl text-blue-600"><Users size={24}/></div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Citizens</p>
              <p className="text-2xl font-bold">12,482</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="bg-orange-100 p-3 rounded-2xl text-orange-600"><Truck size={24}/></div>
            <div>
              <p className="text-sm font-medium text-gray-500">Active Requests</p>
              <p className="text-2xl font-bold">148</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-2xl text-green-600"><MapPin size={24}/></div>
            <div>
              <p className="text-sm font-medium text-gray-500">Centers</p>
              <p className="text-2xl font-bold">42</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="bg-purple-100 p-3 rounded-2xl text-purple-600"><TrendingUp size={24}/></div>
            <div>
              <p className="text-sm font-medium text-gray-500">Recycled (Tons)</p>
              <p className="text-2xl font-bold">8.4</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Geographic Trends */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-900 mb-8">Recycling by Area (kg)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={areaData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                  {areaData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Requests Table */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-900">Recent Pickup Requests</h3>
            <button className="text-sm font-bold text-green-600 hover:underline">View All</button>
          </div>
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  <th className="pb-4">Citizen</th>
                  <th className="pb-4">Type</th>
                  <th className="pb-4">Status</th>
                  <th className="pb-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { user: 'Amit Sharma', type: 'Refrigerator', status: 'Pending', color: 'orange' },
                  { user: 'Deepika R.', type: '2x Laptops', status: 'Completed', color: 'green' },
                  { user: 'Vikram K.', type: 'Battery Bulk', status: 'Scheduled', color: 'blue' },
                  { user: 'Anjali S.', type: 'E-Waste Box', status: 'Pending', color: 'orange' },
                ].map((row, idx) => (
                  <tr key={idx} className="group">
                    <td className="py-4">
                      <p className="text-sm font-bold text-gray-900">{row.user}</p>
                    </td>
                    <td className="py-4">
                      <span className="text-xs font-medium text-gray-500">{row.type}</span>
                    </td>
                    <td className="py-4">
                      <div className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full w-fit bg-${row.color}-50 text-${row.color}-600 border border-${row.color}-100`}>
                        {row.status === 'Pending' ? <AlertCircle size={10}/> : <CheckCircle size={10}/>} {row.status}
                      </div>
                    </td>
                    <td className="py-4 text-right">
                      <button className="p-1 hover:bg-gray-100 rounded-lg text-gray-400 group-hover:text-gray-900 transition-all">
                        <MoreVertical size={16}/>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
