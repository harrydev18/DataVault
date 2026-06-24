import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const CTABanner = () => {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Ready to Extract Data at Scale?
        </h2>
        <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
          Start with our free tier. No credit card required. Scrape up to 1,000 listings per month for free.
        </p>
        <Link
          to="/auth/signup"
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 hover:scale-105 transition-all"
        >
          Get Started Free
          <ArrowRight size={20} />
        </Link>
      </div>
    </section>
  );
};
