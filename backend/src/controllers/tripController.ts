import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import Trip, { ITrip, IPlace } from '../models/Trip';
import { AuthRequest } from '../middleware/auth';
import { asyncHandler, createError } from '../middleware/errorHandler';

// @desc    Get all trips for authenticated user
// @route   GET /api/trips
// @access  Private
export const getTrips = asyncHandler(async (req: AuthRequest, res: Response) => {
  const trips = await Trip.find({ userId: req.user._id }).sort({ createdAt: -1 });

  res.json({
    success: true,
    count: trips.length,
    data: trips
  });
});

// @desc    Get single trip
// @route   GET /api/trips/:id
// @access  Private
export const getTrip = asyncHandler(async (req: AuthRequest, res: Response) => {
  // Validate ObjectId format
  if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid trip ID format'
    });
  }

  const trip = await Trip.findById(req.params.id);

  if (!trip) {
    return res.status(404).json({
      success: false,
      message: 'Trip not found'
    });
  }

  // Check if user owns the trip
  if (trip.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. You can only access your own trips.'
    });
  }

  res.json({
    success: true,
    data: trip
  });
});

// @desc    Create new trip
// @route   POST /api/trips
// @access  Private
export const createTrip = asyncHandler(async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }

  const tripData = {
    ...req.body,
    userId: req.user._id
  };

  const trip = await Trip.create(tripData);

  res.status(201).json({
    success: true,
    message: 'Trip created successfully',
    data: trip
  });
});

// @desc    Update trip
// @route   PUT /api/trips/:id
// @access  Private
export const updateTrip = asyncHandler(async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }

  // Validate ObjectId format
  if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid trip ID format'
    });
  }

  let trip = await Trip.findById(req.params.id);

  if (!trip) {
    return res.status(404).json({
      success: false,
      message: 'Trip not found'
    });
  }

  // Check if user owns the trip
  if (trip.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. You can only update your own trips.'
    });
  }

  trip = await Trip.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  res.json({
    success: true,
    message: 'Trip updated successfully',
    data: trip
  });
});

// @desc    Delete trip
// @route   DELETE /api/trips/:id
// @access  Private
export const deleteTrip = asyncHandler(async (req: AuthRequest, res: Response) => {
  // Validate ObjectId format
  if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid trip ID format'
    });
  }

  const trip = await Trip.findById(req.params.id);

  if (!trip) {
    return res.status(404).json({
      success: false,
      message: 'Trip not found'
    });
  }

  // Check if user owns the trip
  if (trip.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. You can only delete your own trips.'
    });
  }

  await Trip.findByIdAndDelete(req.params.id);

  res.json({
    success: true,
    message: 'Trip deleted successfully'
  });
});

// @desc    Add place to trip itinerary
// @route   POST /api/trips/:id/places
// @access  Private
export const addPlaceToTrip = asyncHandler(async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }

  // Validate ObjectId format
  if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid trip ID format'
    });
  }

  const trip = await Trip.findById(req.params.id);

  if (!trip) {
    return res.status(404).json({
      success: false,
      message: 'Trip not found'
    });
  }

  // Check if user owns the trip
  if (trip.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. You can only add places to your own trips.'
    });
  }

  // Add place to itinerary
  trip.itinerary.push(req.body);
  await trip.save();

  res.status(201).json({
    success: true,
    message: 'Place added to trip successfully',
    data: trip
  });
});

// @desc    Update place in trip itinerary
// @route   PUT /api/trips/:id/places/:placeId
// @access  Private
export const updatePlaceInTrip = asyncHandler(async (req: AuthRequest, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }

  // Validate ObjectId format
  if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid trip ID format'
    });
  }

  const trip = await Trip.findById(req.params.id);

  if (!trip) {
    return res.status(404).json({
      success: false,
      message: 'Trip not found'
    });
  }

  // Check if user owns the trip
  if (trip.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. You can only update places in your own trips.'
    });
  }

  const place = trip.itinerary.id(req.params.placeId);
  if (!place) {
    return res.status(404).json({
      success: false,
      message: 'Place not found in trip itinerary'
    });
  }

  // Update place
  Object.assign(place, req.body);
  await trip.save();

  res.json({
    success: true,
    message: 'Place updated successfully',
    data: trip
  });
});

// @desc    Remove place from trip itinerary
// @route   DELETE /api/trips/:id/places/:placeId
// @access  Private
export const removePlaceFromTrip = asyncHandler(async (req: AuthRequest, res: Response) => {
  // Validate ObjectId format
  if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid trip ID format'
    });
  }

  const trip = await Trip.findById(req.params.id);

  if (!trip) {
    return res.status(404).json({
      success: false,
      message: 'Trip not found'
    });
  }

  // Check if user owns the trip
  if (trip.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. You can only remove places from your own trips.'
    });
  }

  const place = trip.itinerary.id(req.params.placeId);
  if (!place) {
    return res.status(404).json({
      success: false,
      message: 'Place not found in trip itinerary'
    });
  }

  // Remove place
  place.deleteOne();
  await trip.save();

  res.json({
    success: true,
    message: 'Place removed from trip successfully',
    data: trip
  });
});

// @desc    Get trip itinerary
// @route   GET /api/trips/:id/itinerary
// @access  Private
export const getTripItinerary = asyncHandler(async (req: AuthRequest, res: Response) => {
  // Validate ObjectId format
  if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid trip ID format'
    });
  }

  const trip = await Trip.findById(req.params.id).select('itinerary');

  if (!trip) {
    return res.status(404).json({
      success: false,
      message: 'Trip not found'
    });
  }

  // Check if user owns the trip
  if (trip.userId.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. You can only view your own trip itineraries.'
    });
  }

  res.json({
    success: true,
    count: trip.itinerary.length,
    data: trip.itinerary
  });
});
