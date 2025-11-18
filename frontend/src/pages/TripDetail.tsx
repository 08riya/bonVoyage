import React from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, DollarSign, Users } from 'lucide-react';

const TripDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button className="flex items-center text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Trips
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Trip Details</h1>
          <p className="text-gray-600 mt-2">Trip ID: {id}</p>
        </div>

        {/* Trip Content */}
        <div className="text-center py-16">
          <MapPin className="w-20 h-20 text-gray-300 mx-auto mb-6" />
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">Trip Not Found</h3>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            This trip doesn't exist or you don't have permission to view it.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TripDetail;


