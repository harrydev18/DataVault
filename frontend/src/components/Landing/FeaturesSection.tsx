import { Code2, Database, Zap, Download } from 'lucide-react';

export const FeaturesSection = () => {
  const features = [
    {
      icon: Code2,
      title: 'No Coding Required',
      description: 'Paste a URL and select data fields. Our AI handles the complexity.',
    },
    {
      icon: Database,
      title: 'Works on Any Website',
      description: 'Kijiji, Autotrader, eBay, Etsy, Amazon, or any custom site.',
    },
    {
      icon: Zap,
      title: 'Auto Cleaning & Classification',
      description: 'Duplicates removed, seller types identified (individual/dealer/business).',
    },
    {
      icon: Download,
      title: 'Export in Minutes',
      description: 'Download as Excel (.xlsx) or CSV. Ready to analyze.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to extract, clean, and export data at scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={idx}
                className="p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <IconComponent className="text-blue-600" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
