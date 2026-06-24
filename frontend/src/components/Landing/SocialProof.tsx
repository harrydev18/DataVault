import { Star } from 'lucide-react';

export const SocialProof = () => {
  return (
    <section className="bg-gray-50 py-12 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-gray-600 mb-8 text-sm uppercase font-semibold">
          Trusted by thousands of users
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Google */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className="fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
            <div className="text-2xl font-bold text-gray-900">4.8</div>
            <div className="text-gray-600 text-sm">on Google Reviews</div>
          </div>

          {/* Capterra */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className="fill-blue-400 text-blue-400"
                />
              ))}
            </div>
            <div className="text-2xl font-bold text-gray-900">4.7</div>
            <div className="text-gray-600 text-sm">on Capterra</div>
          </div>

          {/* GetApp */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className="fill-green-400 text-green-400"
                />
              ))}
            </div>
            <div className="text-2xl font-bold text-gray-900">4.7</div>
            <div className="text-gray-600 text-sm">on GetApp</div>
          </div>
        </div>
      </div>
    </section>
  );
};
