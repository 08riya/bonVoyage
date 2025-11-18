import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext.tsx';
import { 
  Plus, 
  MapPin, 
  Calendar, 
  TrendingUp,
  Clock,
  Globe
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const quickStats = [
    {
      title: 'Total Trips',
      value: '0',
      icon: MapPin,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Planned Trips',
      value: '0',
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Countries Visited',
      value: '0',
      icon: Globe,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Days Traveling',
      value: '0',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's an overview of your travel plans and activities.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="card p-6">
                <div className="flex items-center">
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                to="/trips/new"
                className="btn-primary w-full flex items-center justify-center"
              >
                <Plus className="w-5 h-5 mr-2" />
                Create New Trip
              </Link>
              <Link
                to="/trips"
                className="btn-secondary w-full flex items-center justify-center"
              >
                <MapPin className="w-5 h-5 mr-2" />
                View All Trips
              </Link>
              <Link
                to="/explore"
                className="btn-secondary w-full flex items-center justify-center"
              >
                <Globe className="w-5 h-5 mr-2" />
                Explore Destinations
              </Link>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="text-center py-8">
              <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No recent activity</p>
              <p className="text-sm text-gray-400">Start planning your first trip!</p>
            </div>
          </div>
        </div>

        {/* Recent Trips */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Trips</h2>
            <Link
              to="/trips"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              View all
            </Link>
          </div>
          
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No trips yet</h3>
            <p className="text-gray-500 mb-6">
              Start planning your first adventure by creating a new trip.
            </p>
            <Link
              to="/trips/new"
              className="btn-primary inline-flex items-center"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Your First Trip
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

