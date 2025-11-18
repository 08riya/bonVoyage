import { Request, Response } from 'express';
import Trip, { IPlace } from '../models/Trip';
import { AuthRequest } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';

// @desc    Search destinations from trips
// @route   GET /api/search/destinations
// @access  Public
export const searchDestinations = asyncHandler(async (req: Request, res: Response) => {
  const { q, page = 1, limit = 20 } = req.query;
  
  if (!q || typeof q !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Search query is required'
    });
  }

  const searchRegex = new RegExp(q, 'i');
  
  // Search in trip destinations
  const trips = await Trip.find({
    destination: searchRegex
  })
    .select('destination title userId createdAt')
    .populate('userId', 'name avatar')
    .limit(Number(limit) * 1)
    .skip((Number(page) - 1) * Number(limit))
    .sort({ createdAt: -1 });

  // Get unique destinations with trip counts
  const destinationMap = new Map();
  
  trips.forEach(trip => {
    const dest = trip.destination;
    if (destinationMap.has(dest)) {
      destinationMap.get(dest).tripCount++;
      destinationMap.get(dest).trips.push({
        id: trip._id,
        title: trip.title,
        user: trip.userId,
        createdAt: trip.createdAt
      });
    } else {
      destinationMap.set(dest, {
        destination: dest,
        tripCount: 1,
        trips: [{
          id: trip._id,
          title: trip.title,
          user: trip.userId,
          createdAt: trip.createdAt
        }]
      });
    }
  });

  const destinations = Array.from(destinationMap.values());

  res.json({
    success: true,
    count: destinations.length,
    query: q,
    data: destinations
  });
});

// @desc    Search places in trip itineraries
// @route   GET /api/search/places
// @access  Public
export const searchPlaces = asyncHandler(async (req: Request, res: Response) => {
  const { q, page = 1, limit = 20 } = req.query;
  
  if (!q || typeof q !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Search query is required'
    });
  }

  const searchRegex = new RegExp(q, 'i');
  
  // Search in trip itineraries
  const trips = await Trip.find({
    'itinerary.name': searchRegex
  })
    .select('itinerary title destination userId')
    .populate('userId', 'name avatar')
    .limit(Number(limit) * 1)
    .skip((Number(page) - 1) * Number(limit));

  // Extract matching places
  const places: any[] = [];
  
  trips.forEach(trip => {
    trip.itinerary.forEach(place => {
      if (place.name.match(searchRegex)) {
        places.push({
          ...place.toObject(),
          trip: {
            id: trip._id,
            title: trip.title,
            destination: trip.destination,
            user: trip.userId
          }
        });
      }
    });
  });

  res.json({
    success: true,
    count: places.length,
    query: q,
    data: places
  });
});

// @desc    Search trips by title or destination
// @route   GET /api/search/trips
// @access  Public
export const searchTrips = asyncHandler(async (req: Request, res: Response) => {
  const { q, page = 1, limit = 20 } = req.query;
  
  if (!q || typeof q !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Search query is required'
    });
  }

  const searchRegex = new RegExp(q, 'i');
  
  const trips = await Trip.find({
    $or: [
      { title: searchRegex },
      { destination: searchRegex },
      { notes: searchRegex }
    ]
  })
    .select('title destination startDate endDate notes userId createdAt')
    .populate('userId', 'name avatar')
    .limit(Number(limit) * 1)
    .skip((Number(page) - 1) * Number(limit))
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    count: trips.length,
    query: q,
    data: trips
  });
});

// @desc    Get popular destinations
// @route   GET /api/search/popular-destinations
// @access  Public
export const getPopularDestinations = asyncHandler(async (req: Request, res: Response) => {
  const { limit = 10 } = req.query;

  const pipeline: any[] = [
    {
      $group: {
        _id: '$destination',
        tripCount: { $sum: 1 },
        trips: { 
          $push: {
            id: '$_id',
            title: '$title',
            userId: '$userId',
            createdAt: '$createdAt'
          }
        }
      }
    },
    { $sort: { tripCount: -1 as const } },
    { $limit: Number(limit) },
    {
      $lookup: {
        from: 'users',
        localField: 'trips.userId',
        foreignField: '_id',
        as: 'users'
      }
    },
    {
      $project: {
        _id: 0,
        destination: '$_id',
        tripCount: 1,
        trips: {
          $map: {
            input: '$trips',
            as: 'trip',
            in: {
              id: '$$trip.id',
              title: '$$trip.title',
              createdAt: '$$trip.createdAt',
              user: {
                $arrayElemAt: [
                  {
                    $filter: {
                      input: '$users',
                      cond: { $eq: ['$$this._id', '$$trip.userId'] }
                    }
                  },
                  0
                ]
              }
            }
          }
        }
      }
    }
  ];

  const popularDestinations = await Trip.aggregate(pipeline);

  res.json({
    success: true,
    count: popularDestinations.length,
    data: popularDestinations
  });
});

// @desc    Get recent trips
// @route   GET /api/search/recent-trips
// @access  Public
export const getRecentTrips = asyncHandler(async (req: Request, res: Response) => {
  const { limit = 10 } = req.query;

  const trips = await Trip.find()
    .select('title destination startDate endDate notes userId createdAt')
    .populate('userId', 'name avatar')
    .sort({ createdAt: -1 })
    .limit(Number(limit));

  res.json({
    success: true,
    count: trips.length,
    data: trips
  });
});
