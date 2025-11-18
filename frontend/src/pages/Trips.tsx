import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, MapPin, Calendar, Globe, Filter } from 'lucide-react';

const Trips: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Trips</h1>
            <p className="text-gray-600 mt-2">
              Manage and organize all your travel plans in one place.
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <Link
              to="/trips/new"
              className="btn-primary inline-flex items-center"
            >
              <Plus className="w-5 h-5 mr-2" />
              New Trip
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="card p-6 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <Filter className="w-5 h-5 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">Filters:</span>
              <select className="input w-auto">
                <option value="">All Status</option>
                <option value="planning">Planning</option>
                <option value="confirmed">Confirmed</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className="text-sm text-gray-500">
              0 trips found
            </div>
          </div>
        </div>

        {/* Trips Grid */}
        <div className="text-center py-16">
          <MapPin className="w-20 h-20 text-gray-300 mx-auto mb-6" />
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">No trips yet</h3>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Start planning your first adventure! Create a new trip to begin organizing 
            your destinations, activities, and travel details.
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
  );
};

export default Trips;


