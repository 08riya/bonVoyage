# Travel Planner Backend

RESTful API for the Travel Planner application built with Node.js, Express, TypeScript, and MongoDB.

## Features

- **User Authentication**: JWT-based authentication with secure password hashing
- **Trip Management**: Full CRUD operations for trips and destinations
- **Activity Planning**: Add and manage activities for each destination
- **Budget Tracking**: Track expenses and budget for your trips
- **Public/Private Trips**: Share your trips with the community or keep them private
- **Search & Discovery**: Find popular destinations and explore public trips
- **Data Validation**: Comprehensive input validation and error handling
- **Security**: Helmet, CORS, and other security middleware

## Tech Stack

- **Node.js** with **Express.js**
- **TypeScript** for type safety
- **MongoDB** with **Mongoose** ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation
- **Helmet** for security headers
- **CORS** for cross-origin requests

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/travel-planner
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRE=7d
   FRONTEND_URL=http://localhost:3000
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Access the API**
   - API: http://localhost:5000
   - Health Check: http://localhost:5000/health

## API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

#### Update Profile
```http
PUT /api/auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Smith",
  "bio": "Travel enthusiast"
}
```

### Trip Endpoints

#### Get User's Trips
```http
GET /api/trips?page=1&limit=10&status=planning
Authorization: Bearer <token>
```

#### Get Public Trips
```http
GET /api/trips/public?page=1&limit=10&country=France
```

#### Create Trip
```http
POST /api/trips
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "European Adventure",
  "description": "A 2-week trip across Europe",
  "startDate": "2024-06-01",
  "endDate": "2024-06-15",
  "isPublic": true,
  "budget": {
    "total": 5000,
    "currency": "USD"
  }
}
```

#### Update Trip
```http
PUT /api/trips/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Trip Title",
  "status": "confirmed"
}
```

#### Delete Trip
```http
DELETE /api/trips/:id
Authorization: Bearer <token>
```

### Destination Endpoints

#### Add Destination to Trip
```http
POST /api/trips/:id/destinations
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Paris",
  "location": {
    "city": "Paris",
    "country": "France",
    "coordinates": {
      "lat": 48.8566,
      "lng": 2.3522
    }
  },
  "startDate": "2024-06-01",
  "endDate": "2024-06-05",
  "accommodation": {
    "name": "Hotel Plaza",
    "type": "hotel",
    "address": "123 Champs-Élysées, Paris",
    "cost": 200
  }
}
```

#### Update Destination
```http
PUT /api/trips/:id/destinations/:destinationId
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Destination Name",
  "notes": "Updated notes"
}
```

#### Delete Destination
```http
DELETE /api/trips/:id/destinations/:destinationId
Authorization: Bearer <token>
```

### Activity Endpoints

#### Add Activity to Destination
```http
POST /api/trips/:id/destinations/:destinationId/activities
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Visit Eiffel Tower",
  "description": "Climb to the top of the Eiffel Tower",
  "date": "2024-06-02",
  "cost": 25,
  "category": "sightseeing"
}
```

#### Update Activity
```http
PUT /api/trips/:id/destinations/:destinationId/activities/:activityId
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Activity Name",
  "cost": 30
}
```

#### Delete Activity
```http
DELETE /api/trips/:id/destinations/:destinationId/activities/:activityId
Authorization: Bearer <token>
```

### Explore Endpoints

#### Get Popular Destinations
```http
GET /api/destinations/popular?limit=10
```

#### Search Destinations
```http
GET /api/destinations/search?q=paris&page=1&limit=20
```

#### Get User Profile
```http
GET /api/users/:id
```

#### Get User's Public Trips
```http
GET /api/users/:id/trips?page=1&limit=10
```

## Data Models

### User Model
```typescript
interface User {
  name: string;
  email: string;
  password: string;
  avatar?: string;
  bio?: string;
  preferences: {
    currency: string;
    language: string;
    notifications: boolean;
  };
  isEmailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### Trip Model
```typescript
interface Trip {
  title: string;
  description?: string;
  user: ObjectId;
  destinations: Destination[];
  startDate: Date;
  endDate: Date;
  budget?: {
    total: number;
    spent: number;
    currency: string;
  };
  status: 'planning' | 'confirmed' | 'ongoing' | 'completed' | 'cancelled';
  isPublic: boolean;
  tags: string[];
  coverImage?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Destination Model
```typescript
interface Destination {
  name: string;
  location: {
    city: string;
    country: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  startDate: Date;
  endDate: Date;
  accommodation?: {
    name: string;
    type: string;
    address: string;
    cost?: number;
  };
  activities: Activity[];
  notes?: string;
  photos?: string[];
}
```

### Activity Model
```typescript
interface Activity {
  name: string;
  description?: string;
  date: Date;
  cost?: number;
  category: 'sightseeing' | 'food' | 'transport' | 'entertainment' | 'shopping' | 'other';
}
```

## Development

### Available Scripts
```bash
npm run dev          # Start development server with nodemon
npm run build        # Build TypeScript to JavaScript
npm start           # Start production server
npm run lint        # Run ESLint
npm run lint:fix    # Fix ESLint errors
npm test            # Run tests
```

### Project Structure
```
backend/
├── src/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   └── server.ts        # Main server file
├── package.json
├── tsconfig.json
└── nodemon.json
```

## Error Handling

The API uses consistent error responses:

```json
{
  "success": false,
  "message": "Error message",
  "errors": [
    {
      "field": "email",
      "message": "Email is required"
    }
  ]
}
```

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcryptjs for secure password storage
- **Input Validation**: express-validator for request validation
- **Security Headers**: Helmet middleware for security headers
- **CORS**: Configurable cross-origin resource sharing
- **Rate Limiting**: Protection against abuse (can be added)

## Testing

```bash
npm test            # Run all tests
npm run test:watch  # Run tests in watch mode
npm run test:coverage # Run tests with coverage
```

## Deployment

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/travel-planner
JWT_SECRET=your-production-jwt-secret
JWT_EXPIRE=7d
FRONTEND_URL=https://your-frontend-domain.com
```

### Build for Production
```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.


