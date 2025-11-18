import { apiClient } from './api.ts';
import { Trip, ApiResponse, TripFilters, Destination, Activity } from '../types';

export const tripService = {
  async getTrips(filters: TripFilters = {}): Promise<ApiResponse<Trip[]>> {
    const params = new URLSearchParams();
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.status) params.append('status', filters.status);
    if (filters.sort) params.append('sort', filters.sort);

    const queryString = params.toString();
    const url = queryString ? `/trips?${queryString}` : '/trips';
    
    return await apiClient.get<ApiResponse<Trip[]>>(url);
  },

  async getPublicTrips(filters: any = {}): Promise<ApiResponse<Trip[]>> {
    const params = new URLSearchParams();
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.country) params.append('country', filters.country);
    if (filters.sort) params.append('sort', filters.sort);

    const queryString = params.toString();
    const url = queryString ? `/trips/public?${queryString}` : '/trips/public';
    
    return await apiClient.get<ApiResponse<Trip[]>>(url);
  },

  async getTrip(id: string): Promise<Trip> {
    const response = await apiClient.get<ApiResponse<Trip>>(`/trips/${id}`);
    return response.data!;
  },

  async createTrip(tripData: Partial<Trip>): Promise<Trip> {
    const response = await apiClient.post<ApiResponse<Trip>>('/trips', tripData);
    return response.data!;
  },

  async updateTrip(id: string, tripData: Partial<Trip>): Promise<Trip> {
    const response = await apiClient.put<ApiResponse<Trip>>(`/trips/${id}`, tripData);
    return response.data!;
  },

  async deleteTrip(id: string): Promise<void> {
    await apiClient.delete<ApiResponse<void>>(`/trips/${id}`);
  },

  async addDestination(tripId: string, destination: Partial<Destination>): Promise<Trip> {
    const response = await apiClient.post<ApiResponse<Trip>>(
      `/trips/${tripId}/destinations`,
      destination
    );
    return response.data!;
  },

  async updateDestination(
    tripId: string,
    destinationId: string,
    destination: Partial<Destination>
  ): Promise<Trip> {
    const response = await apiClient.put<ApiResponse<Trip>>(
      `/trips/${tripId}/destinations/${destinationId}`,
      destination
    );
    return response.data!;
  },

  async deleteDestination(tripId: string, destinationId: string): Promise<Trip> {
    const response = await apiClient.delete<ApiResponse<Trip>>(
      `/trips/${tripId}/destinations/${destinationId}`
    );
    return response.data!;
  },

  async addActivity(
    tripId: string,
    destinationId: string,
    activity: Partial<Activity>
  ): Promise<Trip> {
    const response = await apiClient.post<ApiResponse<Trip>>(
      `/trips/${tripId}/destinations/${destinationId}/activities`,
      activity
    );
    return response.data!;
  },

  async updateActivity(
    tripId: string,
    destinationId: string,
    activityId: string,
    activity: Partial<Activity>
  ): Promise<Trip> {
    const response = await apiClient.put<ApiResponse<Trip>>(
      `/trips/${tripId}/destinations/${destinationId}/activities/${activityId}`,
      activity
    );
    return response.data!;
  },

  async deleteActivity(
    tripId: string,
    destinationId: string,
    activityId: string
  ): Promise<Trip> {
    const response = await apiClient.delete<ApiResponse<Trip>>(
      `/trips/${tripId}/destinations/${destinationId}/activities/${activityId}`
    );
    return response.data!;
  },
};

