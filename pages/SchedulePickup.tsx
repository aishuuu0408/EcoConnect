
import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Truck, ChevronRight, Package, Info, CheckCircle2, Award } from 'lucide-react';
import { User } from '../types';

const SchedulePickup: React.FC<{ user: User }> = ({ user }) => {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    wasteType: '',
    estimatedWeight: 0,
    date: '',
    time: '',
    address: user.role === 'CITIZEN' ? '123, Anna Nagar West, Chennai' : '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-xl mx-auto py-12 text-center space-y-6 animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={48} />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Request Successful!</h1>
        <p className="text-gray-500 text-lg">Your e-waste pickup has been scheduled for <span className="font-bold text-gray-900">{formData.date}</span> at <span className="font-bold text-gray-900">{formData.time}</span>.</p>
        <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 text-left space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-400">Request ID:</span>
            <span className="font-mono font-bold">EW-58291</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Estimated Points:</span>
            <span className="text-green-600 font-bold">+250 Points</span>
          </div>
        </div>
        <button 
          onClick={() => { setIsSubmitted(false); setStep(1); }}
          className="w-full bg-green-600 py-4 rounded-2xl text-white font-bold hover:bg-green-700 transition-all shadow-xl shadow-green-200"
        >
          View Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="mb-12">
        <h1 className="text-2xl font-bold text-gray-900">Schedule a Pickup</h1>
        <p className="text-gray-500">Complete the form below to request a home collection.</p>
        
        {/* Step Progress */}
        <div className="flex items-center gap-4 mt-8">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div className={`flex items-center gap-2 ${step >= s ? 'text-green-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step === s ? 'bg-green-600 text-white shadow-lg shadow-green-200' : step > s ? 'bg-green-100 text-green-600' : 'bg-gray-100'}`}>
                  {s}
                </div>
                <span className="hidden sm:block text-sm font-semibold">{s === 1 ? 'Details' : s === 2 ? 'DateTime' : 'Confirm'}</span>
              </div>
              {s < 3 && <div className={`flex-1 h-0.5 max-w-[60px] ${step > s ? 'bg-green-600' : 'bg-gray-100'}`}></div>}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">What are you recycling?</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Smartphones', 'Laptops', 'Monitors', 'Home Appliances', 'Batteries', 'Other'].map(type => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData({...formData, wasteType: type})}
                        className={`p-3 rounded-2xl border text-sm font-medium transition-all ${formData.wasteType === type ? 'bg-green-50 border-green-600 text-green-700' : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-green-200'}`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Estimated Total Weight (kg)</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="range" 
                      min="0" 
                      max="50" 
                      step="0.5"
                      className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                      onChange={(e) => setFormData({...formData, estimatedWeight: parseFloat(e.target.value)})}
                    />
                    <span className="text-xl font-bold text-green-600 min-w-[60px]">{formData.estimatedWeight} kg</span>
                  </div>
                </div>
                <button 
                  type="button" 
                  onClick={() => setStep(2)}
                  className="w-full bg-green-600 py-4 rounded-2xl text-white font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-2"
                >
                  Next Step <ChevronRight size={20} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                      <Calendar size={16} /> Preferred Date
                    </label>
                    <input 
                      type="date" 
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-green-500" 
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                      <Clock size={16} /> Preferred Slot
                    </label>
                    <select 
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-green-500"
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                      required
                    >
                      <option value="">Select Time</option>
                      <option>09:00 AM - 12:00 PM</option>
                      <option>12:00 PM - 03:00 PM</option>
                      <option>03:00 PM - 06:00 PM</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <MapPin size={16} /> Pickup Address
                  </label>
                  <textarea 
                    rows={3}
                    placeholder="Enter full address with landmark..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-green-500"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    required
                  />
                </div>
                <div className="flex gap-4">
                  <button 
                    type="button" 
                    onClick={() => setStep(1)}
                    className="flex-1 bg-gray-100 py-4 rounded-2xl text-gray-600 font-bold hover:bg-gray-200 transition-all"
                  >
                    Back
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setStep(3)}
                    className="flex-[2] bg-green-600 py-4 rounded-2xl text-white font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-2"
                  >
                    Review & Confirm <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                <div className="bg-gray-50 rounded-3xl p-6 space-y-4 border border-gray-100">
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="bg-green-100 p-2 rounded-xl text-green-600">
                        <Package size={20} />
                      </div>
                      <span className="font-bold">{formData.wasteType}</span>
                    </div>
                    <span className="text-gray-500">{formData.estimatedWeight} kg</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-400 mb-1">Date</p>
                      <p className="font-semibold">{formData.date}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 mb-1">Slot</p>
                      <p className="font-semibold">{formData.time}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-400 mb-1 text-sm">Address</p>
                    <p className="text-sm font-semibold">{formData.address}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button 
                    type="button" 
                    onClick={() => setStep(2)}
                    className="flex-1 bg-gray-100 py-4 rounded-2xl text-gray-600 font-bold hover:bg-gray-200 transition-all"
                  >
                    Edit
                  </button>
                  <button 
                    type="submit" 
                    className="flex-[2] bg-green-600 py-4 rounded-2xl text-white font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-200 flex items-center justify-center gap-2"
                  >
                    Confirm Pickup <Truck size={20} />
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Info size={18} className="text-blue-500" /> Important Info
            </h3>
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0"></div>
                Please ensure devices are powered off and accessible.
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0"></div>
                Data destruction is provided for all laptops and phones.
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0"></div>
                Pickups can be cancelled up to 2 hours before the slot.
              </li>
            </ul>
          </div>

          <div className="bg-blue-900 p-6 rounded-3xl text-white text-center">
            <Award size={32} className="mx-auto mb-4 text-blue-300" />
            <h3 className="font-bold text-lg mb-1">Eco Reward</h3>
            <p className="text-blue-200 text-xs mb-4">Complete this pickup and earn up to</p>
            <p className="text-3xl font-black text-white">500</p>
            <p className="text-blue-300 text-xs mt-1 uppercase tracking-widest font-bold">Eco-Points</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchedulePickup;
