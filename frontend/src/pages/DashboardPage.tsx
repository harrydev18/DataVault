import { useAuth } from '../hooks/useAuth';
import { BarChart3, Database, Zap, DollarSign } from 'lucide-react';

export const DashboardPage = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Total Data Scraped', value: '12,540', icon: Database },
    { label: 'Data Cleaned', value: '98%', icon: Database },
    { label: 'Jobs Running', value: '3', icon: Zap },
    { label: 'API Cost', value: '$0/mo', icon: DollarSign },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user?.email}</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <div key={idx} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-600 font-medium">{stat.label}</h3>
                  <IconComponent className="text-blue-600" size={24} />
                </div>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* Recent Jobs */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Jobs</h2>
          <div className="text-center py-12 text-gray-500">
            <p>No jobs yet. Create your first scraping job to get started.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
