
import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Recycle, Award, MapPin, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-green-600 p-2 rounded-lg text-white">
              <Leaf size={24} />
            </div>
            <span className="font-bold text-2xl text-gray-900 tracking-tight">EcoCollect</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-green-600 transition-colors">Features</a>
            <a href="#how-it-works" className="text-gray-600 hover:text-green-600 transition-colors">How it Works</a>
            <Link to="/login" className="px-5 py-2.5 rounded-full bg-green-600 text-white font-medium hover:bg-green-700 transition-all shadow-lg shadow-green-200">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-[1.1]">
              Recycle Smart. <br/>
              Earn Eco-Points. <br/>
              <span className="text-green-600">Save Chennai.</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-xl mx-auto lg:mx-0">
              Join thousands of Chennai residents in disposing of electronic waste responsibly with EcoCollect. Book a pickup for your old laptops, phones, and appliances today.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <Link to="/login" className="px-8 py-4 rounded-full bg-green-600 text-white text-lg font-semibold hover:bg-green-700 transition-all shadow-xl shadow-green-200 flex items-center gap-2">
                Join the Mission <ArrowRight size={20} />
              </Link>
              <a href="#how-it-works" className="px-8 py-4 rounded-full bg-white text-gray-700 text-lg font-semibold border border-gray-200 hover:border-green-600 hover:text-green-600 transition-all">
                Learn More
              </a>
            </div>
            <div className="flex items-center gap-8 pt-4 justify-center lg:justify-start">
              <div className="text-center lg:text-left">
                <p className="text-3xl font-bold text-gray-900">150k+</p>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Kg Recycled</p>
              </div>
              <div className="w-px h-10 bg-gray-200"></div>
              <div className="text-center lg:text-left">
                <p className="text-3xl font-bold text-gray-900">20k+</p>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Eco Partners</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-green-200 rounded-full filter blur-3xl opacity-20 transform translate-x-10 translate-y-10"></div>
            {/* Updated Hero Image to relevant e-waste piles/circuit boards */}
            <img 
              src="https://images.unsplash.com/photo-1612965110667-4175024b0dcc?auto=format&fit=crop&q=80&w=1000" 
              alt="Electronic Waste Pile for Recycling" 
              className="relative w-full aspect-square md:aspect-video lg:aspect-square object-cover rounded-3xl shadow-2xl z-10"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Why Choose EcoCollect?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Our platform makes it easy, rewarding, and impactful to recycle your old electronics.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl hover:shadow-gray-100 transition-all border border-transparent hover:border-green-100 group">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <MapPin size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">Nearby Centers</h3>
              <p className="text-gray-600 leading-relaxed">Find verified e-waste collection points across T-Nagar, OMR, Velachery, and more.</p>
            </div>
            <div className="p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl hover:shadow-gray-100 transition-all border border-transparent hover:border-green-100 group">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <Award size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">Eco-Points Rewards</h3>
              <p className="text-gray-600 leading-relaxed">Earn points for every kilogram you recycle and redeem them for coupons or plant trees.</p>
            </div>
            <div className="p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl hover:shadow-gray-100 transition-all border border-transparent hover:border-green-100 group">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">Safe Disposal</h3>
              <p className="text-gray-600 leading-relaxed">We guarantee eco-friendly processing and data destruction for all electronics collected.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-4 bg-green-900 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold">How It Works</h2>
            <p className="text-green-300 max-w-2xl mx-auto">Three simple steps to make a difference in just a few minutes.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-green-800"></div>
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-green-800 rounded-full flex items-center justify-center text-3xl font-bold border-4 border-green-700 mx-auto relative z-10">1</div>
              <h3 className="text-2xl font-bold">Schedule</h3>
              <p className="text-green-200">Log in and request a home pickup or choose a nearby drop-off center.</p>
            </div>
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-green-800 rounded-full flex items-center justify-center text-3xl font-bold border-4 border-green-700 mx-auto relative z-10">2</div>
              <h3 className="text-2xl font-bold">Recycle</h3>
              <p className="text-green-200">Our certified team collects your e-waste and ensures eco-friendly processing.</p>
            </div>
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-green-800 rounded-full flex items-center justify-center text-3xl font-bold border-4 border-green-700 mx-auto relative z-10">3</div>
              <h3 className="text-2xl font-bold">Earn Rewards</h3>
              <p className="text-green-200">Receive Eco-Points instantly in your wallet to redeem for exciting rewards.</p>
            </div>
          </div>
          <div className="mt-20 text-center">
            <Link to="/login" className="px-10 py-4 rounded-full bg-white text-green-900 text-lg font-bold hover:bg-green-50 transition-all shadow-2xl">
              Start Recycling Today
            </Link>
          </div>
        </div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-green-800 rounded-full filter blur-[100px] opacity-20"></div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-green-600 p-2 rounded-lg text-white">
                <Leaf size={24} />
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">EcoCollect</span>
            </div>
            <p className="text-gray-500 leading-relaxed">Making Chennai a cleaner, greener, and more sustainable city one electronic item at a time.</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-600">
              <li><a href="#" className="hover:text-green-600 transition-colors">Home</a></li>
              <li><a href="#features" className="hover:text-green-600 transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-green-600 transition-colors">How it Works</a></li>
              <li><Link to="/login" className="hover:text-green-600 transition-colors">Recycle Now</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Support</h4>
            <ul className="space-y-4 text-gray-600">
              <li><a href="#" className="hover:text-green-600 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-green-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-green-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-green-600 transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Stay Updated</h4>
            <p className="text-gray-500 mb-4">Subscribe for recycling tips and city news.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email address" className="bg-white border border-gray-200 rounded-xl px-4 py-2 flex-1 outline-none focus:border-green-600" />
              <button className="bg-green-600 text-white px-4 py-2 rounded-xl font-bold">Go</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-gray-200 mt-16 pt-8 text-center text-gray-500">
          <p>© 2024 EcoCollect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
