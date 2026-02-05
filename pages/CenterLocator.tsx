
import React, { useState } from 'react';
import { MapPin, Search, Phone, Clock, Navigation, Info, X } from 'lucide-react';
import { MOCK_CENTERS, CHENNAI_AREAS } from '../constants';
import { CollectionCenter } from '../types';

const CenterLocator: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArea, setSelectedArea] = useState('All Areas');
  const [selectedCenter, setSelectedCenter] = useState<CollectionCenter | null>(null);

  const filteredCenters = MOCK_CENTERS.filter(center => {
    const matchesSearch = center.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         center.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesArea = selectedArea === 'All Areas' || center.area === selectedArea;
    return matchesSearch && matchesArea;
  });

  return (
    <div className="h-full flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row gap-4 justify-between md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Collection Centers</h1>
          <p className="text-gray-500">Find the nearest verified drop-off point in Chennai.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg flex items-center gap-2 text-sm border border-blue-100">
            <Info size={16} />
            <span>4 new centers added this week</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 overflow-hidden">
        {/* Sidebar: Search and List */}
        <div className="w-full lg:w-[400px] flex flex-col gap-4">
          <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm space-y-4 shrink-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search center name or address..."
                className="w-full bg-gray-50 border-none rounded-2xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-green-500 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => setSelectedArea('All Areas')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${selectedArea === 'All Areas' ? 'bg-green-600 text-white shadow-lg shadow-green-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                All Areas
              </button>
              {CHENNAI_AREAS.slice(0, 5).map(area => (
                <button 
                  key={area}
                  onClick={() => setSelectedArea(area)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${selectedArea === area ? 'bg-green-600 text-white shadow-lg shadow-green-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {filteredCenters.map(center => (
              <div 
                key={center.id}
                onClick={() => setSelectedCenter(center)}
                className={`p-5 rounded-3xl border transition-all cursor-pointer group ${selectedCenter?.id === center.id ? 'border-green-600 bg-green-50/50' : 'bg-white border-gray-100 hover:border-green-200'}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-green-700">{center.name}</h3>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-green-600 bg-green-100 px-2 py-0.5 rounded-full">{center.area}</span>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex gap-2 text-sm text-gray-500">
                    <MapPin size={14} className="shrink-0 mt-0.5" />
                    <p className="leading-snug">{center.address}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Clock size={14} />
                    <span>{center.timings}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-2 bg-white border border-gray-200 py-2 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors">
                    <Phone size={14} /> Call
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 bg-green-600 py-2 rounded-xl text-xs font-bold text-white hover:bg-green-700 transition-colors">
                    <Navigation size={14} /> Directions
                  </button>
                </div>
              </div>
            ))}
            {filteredCenters.length === 0 && (
              <div className="text-center py-12 px-4 bg-white rounded-3xl border border-dashed border-gray-200">
                <p className="text-gray-400 italic">No centers found in this area yet.</p>
              </div>
            )}
          </div>
        </div>

        {/* Interactive Map Simulation */}
        <div className="flex-1 bg-white rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden min-h-[400px]">
          <div className="absolute inset-0 bg-gray-100 flex items-center justify-center overflow-hidden">
            {/* Mock Map Background Grid */}
            <div className="w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#2E7D32 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
            
            {/* Render center pins */}
            {filteredCenters.map((center, idx) => (
              <div 
                key={center.id}
                className={`absolute transform -translate-x-1/2 -translate-y-full cursor-pointer transition-all duration-300 ${selectedCenter?.id === center.id ? 'scale-125 z-30' : 'scale-100 z-10'}`}
                style={{ 
                  left: `${20 + (idx * 15) % 60}%`, 
                  top: `${30 + (idx * 20) % 50}%` 
                }}
                onClick={() => setSelectedCenter(center)}
              >
                <div className="relative">
                  <div className={`p-2 rounded-full shadow-lg ${selectedCenter?.id === center.id ? 'bg-green-600 text-white' : 'bg-white text-green-600 border border-green-200'}`}>
                    <MapPin size={24} />
                  </div>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full mb-2 bg-white px-3 py-1 rounded-lg shadow-xl border border-gray-100 whitespace-nowrap hidden group-hover:block">
                    <p className="text-xs font-bold text-gray-800">{center.name}</p>
                  </div>
                </div>
              </div>
            ))}

            <div className="absolute bottom-6 right-6 flex flex-col gap-2">
              <button className="w-10 h-10 bg-white shadow-lg rounded-xl flex items-center justify-center text-gray-600 font-bold text-xl hover:bg-gray-50 transition-all">+</button>
              <button className="w-10 h-10 bg-white shadow-lg rounded-xl flex items-center justify-center text-gray-600 font-bold text-xl hover:bg-gray-50 transition-all">-</button>
            </div>
            
            {/* Selected Center Info Overlay (Mobile friendly) */}
            {selectedCenter && (
              <div className="absolute bottom-6 left-6 right-6 lg:hidden bg-white p-4 rounded-2xl shadow-2xl border border-green-100 animate-in slide-in-from-bottom-4">
                 <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-900">{selectedCenter.name}</h3>
                  <button onClick={() => setSelectedCenter(null)} className="text-gray-400"><X size={18} /></button>
                </div>
                <p className="text-xs text-gray-500 mb-4">{selectedCenter.address}</p>
                <button className="w-full bg-green-600 py-3 rounded-xl text-white font-bold flex items-center justify-center gap-2">
                  <Navigation size={18} /> Start Navigation
                </button>
              </div>
            )}
          </div>
          
          <div className="absolute top-6 left-6 bg-white/80 backdrop-blur px-4 py-2 rounded-xl text-xs font-semibold text-gray-700 shadow-sm border border-white/20">
            Chennai City View
          </div>
        </div>
      </div>
    </div>
  );
};

export default CenterLocator;
