import { Link } from 'react-router-dom';
import { ArrowRight, Zap } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-blue-50 to-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full mb-8">
          <Zap size={16} className="text-blue-600" />
          <span className="text-blue-600 font-semibold text-sm">
            No coding required • Works on any website
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Extract Data from
          <br />
          <span className="text-blue-600">Any Website</span>
          <br />
          in Seconds
        </h1>

        {/* Subheading */}
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          DataVault automatically scrapes, cleans, and exports structured data from websites like Kijiji, Autotrader, eBay, Etsy, and more. Get your data in Excel or CSV format.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <Link
            to="/auth/signup"
            className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 hover:scale-105 transition-all flex items-center gap-2"
          >
            Start Free Trial
            <ArrowRight size={20} />
          </Link>
          <button className="px-8 py-4 border-2 border-gray-300 text-gray-900 rounded-lg font-semibold hover:border-gray-400 hover:scale-105 transition-all">
            Watch Demo (2 min)
          </button>
        </div>

        {/* Stats */}
        <div className="mt-16 pt-12 border-t border-gray-200 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div>
            <div className="text-3xl font-bold text-blue-600">10,000+</div>
            <div className="text-gray-600">Data Points Extracted</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600">98%</div>
            <div className="text-gray-600">Data Accuracy</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600">&lt;2min</div>
            <div className="text-gray-600">Setup Time</div>
          </div>
        </div>
      </div>
    </section>
  );
};
