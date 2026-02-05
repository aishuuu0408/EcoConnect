
import React from 'react';
import { Search, ChevronRight, BookOpen, Clock, User, Share2 } from 'lucide-react';
import { MOCK_BLOGS } from '../constants';

const AwarenessBlog: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
        <h1 className="text-4xl font-black text-gray-900">Eco Awareness Hub</h1>
        <p className="text-gray-500 text-lg">Learn about the importance of electronic waste management and discover sustainable practices for a better Chennai.</p>
        <div className="relative max-w-lg mx-auto pt-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 mt-2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search articles, guides, or tips..."
            className="w-full bg-white border border-gray-200 rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-green-500 shadow-sm"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <BookOpen size={24} className="text-green-600" /> Latest Articles
          </h2>
          <div className="grid gap-8">
            {MOCK_BLOGS.map((post, idx) => (
              <div key={post.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col md:flex-row group hover:shadow-xl hover:shadow-gray-100 transition-all">
                <div className="md:w-64 h-64 md:h-auto shrink-0 overflow-hidden">
                  {/* Providing a more relevant image for the second blog post as well */}
                  <img 
                    src={idx === 1 ? "https://images.unsplash.com/photo-1597348989645-46b190ce4918?auto=format&fit=crop&q=80&w=800" : post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                <div className="p-8 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-green-600 uppercase tracking-widest">{post.category}</span>
                    <h3 className="text-2xl font-bold text-gray-900 leading-tight hover:text-green-700 transition-colors cursor-pointer">{post.title}</h3>
                    <p className="text-gray-500 line-clamp-2 leading-relaxed">{post.excerpt}</p>
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-gray-50 mt-6">
                    <div className="flex items-center gap-6 text-xs text-gray-400 font-medium">
                      <div className="flex items-center gap-1.5"><Clock size={14}/> 5 min read</div>
                      <div className="flex items-center gap-1.5"><User size={14}/> {post.author}</div>
                    </div>
                    <button className="text-green-600 font-bold flex items-center gap-1 group/btn">
                      Read More <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-green-50 p-8 rounded-3xl border border-green-100 space-y-6">
            <h3 className="text-xl font-bold text-green-900">Subscribe for Tips</h3>
            <p className="text-green-700 text-sm leading-relaxed">Get weekly updates on safe e-waste disposal and upcoming city-wide recycling drives.</p>
            <div className="space-y-3">
              <input type="email" placeholder="Your email address" className="w-full bg-white border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500" />
              <button className="w-full bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-100">Subscribe Now</button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6">Popular Topics</h3>
            <div className="flex flex-wrap gap-2">
              {['Safety', 'Mobile Recycling', 'Chennai News', 'Data Destruction', 'Environment', 'Eco-Points', 'DIY Tips'].map(tag => (
                <button key={tag} className="px-4 py-2 bg-gray-50 text-gray-600 rounded-xl text-xs font-bold hover:bg-green-50 hover:text-green-600 transition-all">
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="relative group overflow-hidden rounded-3xl h-64 shadow-lg">
             {/* Updated secondary image to be e-waste themed */}
             <img src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end">
               <h4 className="text-white font-bold text-lg mb-2">Watch our 2023 Impact Video</h4>
               <button className="bg-white/20 backdrop-blur text-white px-4 py-2 rounded-xl font-bold text-xs w-fit">Play Now</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AwarenessBlog;
