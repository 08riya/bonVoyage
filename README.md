# Travel Planner App

A comprehensive travel planning application built with Node.js, Express, TypeScript, React, and MongoDB. Plan your perfect trips with detailed itineraries, destination management, and activity tracking.

## Features

### Backend Features
- **User Authentication**: JWT-based authentication with secure password hashing
- **Trip Management**: Full CRUD operations for trips and destinations
- **Activity Planning**: Add and manage activities for each destination
- **Budget Tracking**: Track expenses and budget for your trips
- **Public/Private Trips**: Share your trips with the community or keep them private
- **Search & Discovery**: Find popular destinations and explore public trips
- **Data Validation**: Comprehensive input validation and error handling
- **Security**: Helmet, CORS, and other security middleware

### Frontend Features
- **Modern UI**: Beautiful, responsive design with Tailwind CSS
- **Authentication**: Login, register, and profile management
- **Trip Dashboard**: Overview of all your trips and statistics
- **Trip Creation**: Intuitive trip planning interface (coming soon)
- **Destination Explorer**: Browse popular destinations and public trips
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Real-time Updates**: React Query for efficient data fetching and caching

## Tech Stack

### Backend
- **Node.js** with **Express.js**
- **TypeScript** for type safety
- **MongoDB** with **Mongoose** ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation
- **Helmet** for security headers
- **CORS** for cross-origin requests

### Frontend
- **React 18** with **TypeScript**
- **React Router** for navigation
- **React Query** for state management and API calls
- **React Hook Form** for form handling
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **React Hot Toast** for notifications

## Project Structure

```
travel-planner-app/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Custom middleware
│   │   ├── models/          # MongoDB models
│   │   ├── routes/          # API routes
│   │   ├── utils/           # Utility functions
│   │   └── server.ts        # Main server file
│   ├── package.json
│   ├── tsconfig.json
│   └── nodemon.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── context/         # React context providers
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── types/           # TypeScript type definitions
│   │   ├── utils/           # Utility functions
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── public/
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd travel-planner-app
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up environment variables**
   
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/travel-planner
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRE=7d
   FRONTEND_URL=http://localhost:3000
   ```

5. **Start the development servers**

   Backend (from backend directory):
   ```bash
   npm run dev
   ```

   Frontend (from frontend directory):
   ```bash
   npm start
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - API Health Check: http://localhost:5000/health

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password
- `POST /api/auth/logout` - Logout user

### Trips
- `GET /api/trips` - Get user's trips
- `GET /api/trips/public` - Get public trips
- `GET /api/trips/:id` - Get single trip
- `POST /api/trips` - Create new trip
- `PUT /api/trips/:id` - Update trip
- `DELETE /api/trips/:id` - Delete trip

### Destinations
- `POST /api/trips/:id/destinations` - Add destination to trip
- `PUT /api/trips/:id/destinations/:destinationId` - Update destination
- `DELETE /api/trips/:id/destinations/:destinationId` - Delete destination

### Activities
- `POST /api/trips/:id/destinations/:destinationId/activities` - Add activity
- `PUT /api/trips/:id/destinations/:destinationId/activities/:activityId` - Update activity
- `DELETE /api/trips/:id/destinations/:destinationId/activities/:activityId` - Delete activity

### Explore
- `GET /api/destinations` - Get popular destinations
- `GET /api/destinations/search` - Search destinations
- `GET /api/users/:id` - Get user profile
- `GET /api/users/:id/trips` - Get user's public trips

## Development

### Backend Development
```bash
cd backend
npm run dev          # Start development server with nodemon
npm run build        # Build TypeScript to JavaScript
npm start           # Start production server
npm run lint        # Run ESLint
npm test            # Run tests
```

### Frontend Development
```bash
cd frontend
npm start           # Start development server
npm run build       # Build for production
npm test            # Run tests
npm run eject       # Eject from Create React App
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Future Enhancements

- [ ] Trip collaboration and sharing
- [ ] Real-time chat for trip planning
- [ ] Integration with booking APIs
- [ ] Mobile app (React Native)
- [ ] Advanced search and filtering
- [ ] Trip templates and recommendations
- [ ] Photo and document uploads
- [ ] Offline support
- [ ] Push notifications
- [ ] Social features (following, likes, comments)

## Support

If you have any questions or need help, please open an issue in the repository or contact the development team.

---

Made with ❤️ for travelers around the world


