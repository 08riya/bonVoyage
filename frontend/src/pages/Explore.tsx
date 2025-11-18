import React, { useState, useEffect } from 'react';
import { Search, MapPin, Calendar, Users, Star, Map, Save } from 'lucide-react';
import { useAuth } from '../AuthContext.tsx';

interface Destination {
  destination: string;
  tripCount: number;
  trips: Array<{
    id: string;
    title: string;
    user: {
      name: string;
      avatar?: string;
    };
    createdAt: string;
  }>;
}

interface OSMPlace {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
  rating?: string;
}

const Explore: React.FC = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [displayDestinations, setDisplayDestinations] = useState<Destination[]>([]);
  const [searchMode, setSearchMode] = useState<'destinations' | 'places'>('destinations');
  const [placeResults, setPlaceResults] = useState<OSMPlace[]>([]);
  const [selectedTripId, setSelectedTripId] = useState('');
  const [userTrips, setUserTrips] = useState<any[]>([]);

  // Load user trips if logged in
  useEffect(() => {
    if (user) {
      loadUserTrips();
    }
  }, [user]);

  // Load popular destinations on component mount
  useEffect(() => {
    loadPopularDestinations();
  }, []);

  const loadUserTrips = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/trips', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setUserTrips(data.data || []);
        if (data.data && data.data.length > 0) {
          setSelectedTripId(data.data[0]._id);
        }
      }
    } catch (err) {
      console.error('Failed to load trips:', err);
    }
  };

  const loadPopularDestinations = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/search/popular-destinations?limit=12');
      if (response.ok) {
        const data = await response.json();
        setDisplayDestinations(data.data || []);
      }
    } catch (error) {
      console.error('Failed to load popular destinations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      if (searchMode === 'destinations') {
        loadPopularDestinations();
      } else {
        setPlaceResults([]);
      }
      return;
    }

    setLoading(true);
    try {
      if (searchMode === 'destinations') {
        // Search destinations from trips
        const response = await fetch(`/api/search/destinations?q=${encodeURIComponent(searchQuery)}&limit=12`);
        if (response.ok) {
          const data = await response.json();
          setDisplayDestinations(data.data || []);
        } else {
          setDisplayDestinations([]);
        }
      } else {
        // Search places using OSM Nominatim API
        const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
          searchQuery
        )}&format=json&limit=10`;

        const res = await fetch(url, {
          headers: {
            'User-Agent': 'TravelPlannerApp/1.0',
          },
        });

        if (!res.ok) throw new Error('Failed to fetch');

        const data = await res.json();

        if (data.length === 0) {
          setPlaceResults([]);
        } else {
          const mapped = data.map((place: any) => ({
            ...place,
            rating: (Math.random() * 5).toFixed(1),
          }));
          setPlaceResults(mapped);
        }
      }
    } catch (error) {
      console.error('Search failed:', error);
      if (searchMode === 'destinations') {
        setDisplayDestinations([]);
      } else {
        setPlaceResults([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const savePlaceToTrip = async (place: OSMPlace) => {
    if (!selectedTripId) {
      alert('Please select a trip first');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const placeData = {
        name: place.display_name.split(',')[0] || 'Unnamed Place',
        address: place.display_name,
        coordinates: { lat: parseFloat(place.lat), lng: parseFloat(place.lon) },
        rating: parseFloat(place.rating || '0'),
        placeId: place.place_id.toString(),
        category: 'place',
        notes: 'Saved from OpenStreetMap Nominatim',
      };

      const res = await fetch(`/api/trips/${selectedTripId}/places`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(placeData),
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.message || 'Failed to save place');
        return;
      }

      alert('Place saved successfully!');
      loadPopularDestinations();
    } catch (err) {
      console.error(err);
      alert('Error saving place');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Explore Amazing Destinations
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover popular travel destinations and get inspired by trips shared by our community.
          </p>
        </div>

        {/* Search Mode Toggle */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex rounded-lg bg-white p-1 shadow-sm border">
            <button
              onClick={() => {
                setSearchMode('destinations');
                setPlaceResults([]);
                loadPopularDestinations();
              }}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                searchMode === 'destinations'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Search Destinations
            </button>
            <button
              onClick={() => {
                setSearchMode('places');
                setDisplayDestinations([]);
              }}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                searchMode === 'places'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Search Places (OSM)
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder={
                searchMode === 'destinations'
                  ? 'Search destinations, countries, or cities...'
                  : 'Search for places using OpenStreetMap...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="input pl-10 w-full"
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </div>

        {/* Trip Selection for Places */}
        {searchMode === 'places' && user && userTrips.length > 0 && (
          <div className="max-w-2xl mx-auto mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Trip:
            </label>
            <select
              value={selectedTripId}
              onChange={(e) => setSelectedTripId(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              {userTrips.map((trip) => (
                <option key={trip._id} value={trip._id}>
                  {trip.title} - {trip.destination}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="mt-2 text-gray-600">Searching...</p>
          </div>
        )}

        {/* Places Results */}
        {!loading && searchMode === 'places' && placeResults.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Place Results for "{searchQuery}"
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {placeResults.map((place) => (
                <div
                  key={place.place_id}
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <Map className="w-6 h-6 text-blue-600" />
                    {place.rating && (
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 mr-1" />
                        <span className="text-sm font-medium">{place.rating}</span>
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold mb-2 line-clamp-2">
                    {place.display_name.split(',')[0]}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {place.display_name}
                  </p>
                  <p className="text-xs text-gray-500 mb-4">
                    {parseFloat(place.lat).toFixed(4)}, {parseFloat(place.lon).toFixed(4)}
                  </p>
                  {user && (
                    <button
                      onClick={() => savePlaceToTrip(place)}
                      disabled={!selectedTripId}
                      className="w-full flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save to Trip
                    </button>
                  )}
                  {!user && (
                    <div className="w-full px-4 py-2 bg-gray-100 text-gray-500 rounded-md text-center text-sm">
                      Sign in to save places
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Destinations Results or Popular Destinations */}
        {!loading && searchMode === 'destinations' && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {searchQuery.trim() ? `Search Results for "${searchQuery}"` : 'Popular Destinations'}
            </h2>

            {displayDestinations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayDestinations.map((destination, index) => (
                  <div key={index} className="card overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative h-48 bg-gradient-to-br from-blue-400 to-purple-500">
                      <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                      <div className="absolute top-4 right-4">
                        <div className="bg-white bg-opacity-90 rounded-full px-3 py-1 flex items-center">
                          <MapPin className="w-4 h-4 text-gray-600 mr-1" />
                          <span className="text-sm font-medium text-gray-700">
                            {destination.tripCount}
                          </span>
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 text-white">
                        <h3 className="text-xl font-semibold">
                          {destination.destination}
                        </h3>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <Users className="w-4 h-4 mr-1" />
                          <span>{destination.tripCount} trips</span>
                        </div>
                        <button className="text-primary-600 hover:text-primary-700 font-medium">
                          View Trips
                        </button>
                      </div>

                      {/* Recent trips */}
                      {destination.trips && destination.trips.length > 0 && (
                        <div className="space-y-2">
                          <p className="text-sm font-medium text-gray-700">Recent trips:</p>
                          {destination.trips.slice(0, 2).map((trip) => (
                            <div key={trip.id} className="text-sm text-gray-600">
                              <span className="font-medium">{trip.title}</span>
                              <span className="text-gray-400 ml-2">by {trip.user.name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No destinations found
                </h3>
                <p className="text-gray-500">
                  Try searching for a different destination or create a trip to a new place!
                </p>
              </div>
            )}
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center bg-primary-600 rounded-lg p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Share Your Adventure?</h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Create your own trip and inspire others with your travel experiences.
          </p>
          <button className="btn bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold">
            Create Your Trip
          </button>
        </div>
      </div>
    </div>
  );
};

export default Explore;
