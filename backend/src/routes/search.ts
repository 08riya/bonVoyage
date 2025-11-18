import express from 'express';
import {
  searchDestinations,
  searchPlaces,
  searchTrips,
  getPopularDestinations,
  getRecentTrips
} from '../controllers/searchController';

const router = express.Router();

// Public search routes
router.get('/destinations', searchDestinations);
router.get('/places', searchPlaces);
router.get('/trips', searchTrips);
router.get('/popular-destinations', getPopularDestinations);
router.get('/recent-trips', getRecentTrips);

export default router;


