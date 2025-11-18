import express from 'express';
import { body } from 'express-validator';
import {
  getTrips,
  getTrip,
  createTrip,
  updateTrip,
  deleteTrip,
  addPlaceToTrip,
  updatePlaceInTrip,
  removePlaceFromTrip,
  getTripItinerary
} from '../controllers/tripController';
import { authenticate } from '../middleware/auth';

const router = express.Router();

// Validation rules
const tripValidation = [
  body('title')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Title must be between 1 and 100 characters'),
  body('destination')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Destination must be between 1 and 200 characters'),
  body('startDate')
    .isISO8601()
    .withMessage('Start date must be a valid ISO 8601 date'),
  body('endDate')
    .isISO8601()
    .withMessage('End date must be a valid ISO 8601 date'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Notes cannot exceed 2000 characters')
];

const placeValidation = [
  body('name')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Place name must be between 1 and 200 characters'),
  body('address')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Address must be between 1 and 500 characters'),
  body('coordinates.lat')
    .isFloat({ min: -90, max: 90 })
    .withMessage('Latitude must be between -90 and 90'),
  body('coordinates.lng')
    .isFloat({ min: -180, max: 180 })
    .withMessage('Longitude must be between -180 and 180'),
  body('rating')
    .optional()
    .isFloat({ min: 0, max: 5 })
    .withMessage('Rating must be between 0 and 5'),
  body('placeId')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Place ID cannot exceed 100 characters'),
  body('photoUrl')
    .optional()
    .isURL()
    .withMessage('Photo URL must be a valid URL'),
  body('category')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Category cannot exceed 100 characters'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Notes cannot exceed 1000 characters')
];

// Protected routes - all require authentication
router.get('/', authenticate, getTrips);
router.get('/:id', authenticate, getTrip);
router.post('/', authenticate, tripValidation, createTrip);
router.put('/:id', authenticate, tripValidation, updateTrip);
router.delete('/:id', authenticate, deleteTrip);

// Place management routes
router.get('/:id/itinerary', authenticate, getTripItinerary);
router.post('/:id/places', authenticate, placeValidation, addPlaceToTrip);
router.put('/:id/places/:placeId', authenticate, placeValidation, updatePlaceInTrip);
router.delete('/:id/places/:placeId', authenticate, removePlaceFromTrip);

export default router;
