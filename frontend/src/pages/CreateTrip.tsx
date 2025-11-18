import React from 'react';
import { ArrowLeft, Plus, MapPin } from 'lucide-react';

const CreateTrip: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button className="flex items-center text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Trips
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Create New Trip</h1>
          <p className="text-gray-600 mt-2">
            Plan your next adventure with our comprehensive trip builder.
          </p>
        </div>

        {/* Trip Form */}
        <div className="card p-8">
          <div className="text-center py-16">
            <Plus className="w-20 h-20 text-gray-300 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Trip Form Coming Soon</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              We're working on an amazing trip creation experience. 
              This feature will be available soon!
            </p>
            <div className="flex items-center justify-center text-sm text-gray-400">
              <MapPin className="w-4 h-4 mr-2" />
              <span>Stay tuned for updates</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateTrip;

