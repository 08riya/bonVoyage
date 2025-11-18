import express from 'express';
import { authenticate } from '../middleware/auth';
import { asyncHandler } from '../middleware/errorHandler';
import User from '../models/User';
import Trip from '../models/Trip';

const router = express.Router();

// @desc    Get user profile by ID
// @route   GET /api/users/:id
// @access  Public
export const getUserProfile = asyncHandler(async (req: express.Request, res: express.Response) => {
  const user = await User.findById(req.params.id).select('-password -email');
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  // Get user's public trips
  const publicTrips = await Trip.find({ 
    user: req.params.id, 
    isPublic: true 
  }).select('title description startDate endDate destinations.location coverImage createdAt');

  res.json({
    success: true,
    data: {
      user: {
        id: user._id,
        name: user.name,
        avatar: user.avatar,
        bio: user.bio,
        preferences: user.preferences,
        createdAt: user.createdAt
      },
      publicTrips: publicTrips
    }
  });
});

// @desc    Get user's public trips
// @route   GET /api/users/:id/trips
// @access  Public
export const getUserPublicTrips = asyncHandler(async (req: express.Request, res: express.Response) => {
  const { page = 1, limit = 10 } = req.query;
  
  const trips = await Trip.find({ 
    user: req.params.id, 
    isPublic: true 
  })
    .sort('-createdAt')
    .limit(Number(limit) * 1)
    .skip((Number(page) - 1) * Number(limit))
    .populate('user', 'name avatar');

  const total = await Trip.countDocuments({ 
    user: req.params.id, 
    isPublic: true 
  });

  res.json({
    success: true,
    count: trips.length,
    total,
    pages: Math.ceil(total / Number(limit)),
    currentPage: Number(page),
    data: trips
  });
});

// @desc    Follow/Unfollow user (placeholder for future feature)
// @route   POST /api/users/:id/follow
// @access  Private
export const followUser = asyncHandler(async (req: express.Request, res: express.Response) => {
  // This is a placeholder for future social features
  res.json({
    success: true,
    message: 'Follow feature coming soon'
  });
});

// Routes
router.get('/:id', getUserProfile);
router.get('/:id/trips', getUserPublicTrips);
router.post('/:id/follow', authenticate, followUser);

export default router;
