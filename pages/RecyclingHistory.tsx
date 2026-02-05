
import React from 'react';
import { History, Package, Clock, CheckCircle2, MapPin, Download } from 'lucide-react';
import { User } from '../types';

const RecyclingHistory: React.FC<{ user: User }> = ({ user }) => {
  const activities = [
    { id: '1', date: 'Nov 12, 2023', type: 'Laptop & Charger', weight: '2.5kg', center: 'OMR Center', points: '+250', status: 'Completed' },
    { id: '2', date: 'Oct 15, 2023', type: 'Old Smartphones (3)', weight: '0.8kg', center: 'Velachery Hub', points: '+150', status: 'Completed' },
    { id: '3', date: 'Sep 20, 2023', type: 'Kitchen Appliances', weight: '5.2kg', center: 'Anna Nagar East', points: '+500', status: 'Completed' },
    { id: '4', date: 'Aug 05, 2023', type: 'Printer & Cables', weight: '4.0kg', center: 'Home Pickup', points: '+400', status: 'Completed' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Activity History</h1>
          <p className="text-gray-500">Review your past contributions and download certificates.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all">
          <Download size={18} /> Download All Reports
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-xs font-bold uppercase tracking-wider">
                <th className="px-8 py-4">Date</th>
                <th className="px-8 py-4">Items</th>
                <th className="px-8 py-4">Location</th>
                <th className="px-8 py-4">Weight</th>
                <th className="px-8 py-4">Eco-Points</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {activities.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-8 py-5 whitespace-nowrap">
                    <p className="text-sm font-bold text-gray-900">{item.date}</p>
                    <p className="text-xs text-gray-400">ID: EW-{item.id}0421</p>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                        <Package size={16} />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{item.type}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin size={14} />
                      <span>{item.center}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-sm font-bold text-gray-900">{item.weight}</span>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-sm font-bold text-green-600">{item.points}</span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 text-xs font-bold text-green-700 bg-green-50 px-2.5 py-1 rounded-full w-fit border border-green-100">
                      <CheckCircle2 size={12} /> {item.status}
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <button className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline">
                      Certificate
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Timeline view for mobile/tablet alternative */}
      <div className="md:hidden space-y-4">
        {activities.map(item => (
          <div key={item.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{item.date}</p>
                <h3 className="font-bold text-gray-900">{item.type}</h3>
              </div>
              <span className="text-green-600 font-black">{item.points}</span>
            </div>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <div className="flex items-center gap-2"><MapPin size={14}/> {item.center}</div>
              <div className="font-bold text-gray-700">{item.weight}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecyclingHistory;
