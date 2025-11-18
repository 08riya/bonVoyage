import express from 'express';
import { authenticate } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';
import Trip from '../models/Trip';

const router = express.Router();

// @desc    Get all unique destinations from trips
// @route   GET /api/destinations
// @access  Public
export const getDestinations = asyncHandler(async (req: express.Request, res: express.Response) => {
  const { page = 1, limit = 20 } = req.query;
  
  const trips = await Trip.find()
    .select('destination title userId')
    .populate('userId', 'name avatar')
    .limit(Number(limit) * 1)
    .skip((Number(page) - 1) * Number(limit));

  // Get unique destinations
  const uniqueDestinations = Array.from(new Set(trips.map(trip => trip.destination)));
  
  const destinationData = uniqueDestinations.map(dest => {
    const tripsWithDest = trips.filter(trip => trip.destination === dest);
    return {
      destination: dest,
      tripCount: tripsWithDest.length,
      trips: tripsWithDest.map(t => ({
        tripTitle: t.title,
        tripId: t._id,
        user: t.userId
      }))
    };
  });

  res.json({
    success: true,
    count: destinationData.length,
    data: destinationData
  });
});

// @desc    Get popular destinations
// @route   GET /api/destinations/popular
// @access  Public
export const getPopularDestinations = asyncHandler(async (req: express.Request, res: express.Response) => {
  const { limit = 10 } = req.query;

  const pipeline: any[] = [
    {
      $group: {
        _id: '$destination',
        count: { $sum: 1 },
        trips: { $addToSet: '$_id' }
      }
    },
    { $sort: { count: -1 } },
    { $limit: Number(limit) },
    {
      $project: {
        _id: 0,
        destination: '$_id',
        tripCount: '$count',
        tripIds: '$trips'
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

// @desc    Search destinations
// @route   GET /api/destinations/search
// @access  Public
export const searchDestinations = asyncHandler(async (req: express.Request, res: express.Response) => {
  const { q, page = 1, limit = 20 } = req.query;
  
  if (!q) {
    return res.status(400).json({
      success: false,
      message: 'Search query is required'
    });
  }

  const searchRegex = new RegExp(q as string, 'i');
  
  const trips = await Trip.find({ destination: searchRegex })
    .select('destination title userId')
    .populate('userId', 'name avatar')
    .limit(Number(limit) * 1)
    .skip((Number(page) - 1) * Number(limit));

  const destinations = trips.map(trip => ({
    destination: trip.destination,
    tripTitle: trip.title,
    tripId: trip._id,
    user: trip.userId
  }));

  res.json({
    success: true,
    count: destinations.length,
    query: q,
    data: destinations
  });
});

// Routes
router.get('/', getDestinations);
router.get('/popular', getPopularDestinations);
router.get('/search', searchDestinations);

export default router;
