# YelpCamp

A full-stack web application for campground reviews and management, built with Node.js, Express, and MongoDB. Users can discover campgrounds, leave reviews, and share their outdoor experiences.

## Features

- **User Authentication & Authorization**: Secure registration and login system using Passport.js
- **Campground Management**: Create, view, edit, and delete campgrounds
- **Review System**: Leave and manage reviews for campgrounds with star ratings
- **Image Upload**: Upload campground photos using Cloudinary
- **Interactive Maps**: View campground locations with Mapbox integration
- **Responsive Design**: Mobile-friendly interface with Bootstrap
- **Security**: Input validation, sanitization, and CSRF protection
- **Session Management**: Persistent user sessions with MongoDB storage

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

### Frontend
- **EJS** - Templating engine
- **Bootstrap** - CSS framework
- **JavaScript** - Client-side functionality

### Authentication & Security
- **Passport.js** - Authentication middleware
- **Helmet.js** - Security middleware
- **Express-mongo-sanitize** - NoSQL injection prevention
- **Joi** - Input validation
- **Sanitize-html** - HTML sanitization

### File Upload & Maps
- **Cloudinary** - Image hosting and management
- **Multer** - File upload handling
- **Mapbox** - Interactive maps and geocoding

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- Cloudinary account
- Mapbox account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mpolisch/yelpcamp.git
   cd yelpcamp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_KEY=your_cloudinary_key
   CLOUDINARY_SECRET=your_cloudinary_secret
   MAPBOX_TOKEN=your_mapbox_token
   DB_URL=mongodb://127.0.0.1:27017/yelp-camp
   SECRET=your_session_secret
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system.

5. **Seed the database (optional)**
   ```bash
   node seeds/index.js
   ```

6. **Start the application**
   ```bash
   node app.js
   ```

7. **Visit the application**
   
   Open your browser and go to `http://localhost:3000`

## Project Structure

```
yelpcamp/
├── app.js                 # Main application file
├── middleware.js          # Custom middleware functions
├── schemas.js            # Joi validation schemas
├── package.json          # Dependencies and scripts
├── cloudinary/           # Cloudinary configuration
├── controllers/          # Route handlers
│   ├── campgrounds.js
│   ├── reviews.js
│   └── users.js
├── models/              # Mongoose models
│   ├── campground.js
│   ├── review.js
│   └── user.js
├── public/              # Static assets
│   ├── js/
│   └── stylesheets/
├── routes/              # Express routes
│   ├── campgrounds.js
│   ├── reviews.js
│   └── users.js
├── seeds/               # Database seeding
├── utils/               # Utility functions
├── views/               # EJS templates
│   ├── campgrounds/
│   ├── users/
│   ├── layouts/
│   └── partials/
└── README.md
```

## API Endpoints

### Campgrounds
- `GET /campgrounds` - View all campgrounds
- `GET /campgrounds/new` - New campground form
- `POST /campgrounds` - Create a new campground
- `GET /campgrounds/:id` - View specific campground
- `GET /campgrounds/:id/edit` - Edit campground form
- `PUT /campgrounds/:id` - Update campground
- `DELETE /campgrounds/:id` - Delete campground

### Reviews
- `POST /campgrounds/:id/reviews` - Add review to campground
- `DELETE /campgrounds/:id/reviews/:reviewId` - Delete review

### Authentication
- `GET /register` - Registration form
- `POST /register` - Create new user
- `GET /login` - Login form
- `POST /login` - Authenticate user
- `GET /logout` - Logout user

## Security Features

- **Authentication**: Users must be logged in to create/edit campgrounds and reviews
- **Authorization**: Users can only edit/delete their own campgrounds and reviews
- **Input Validation**: Server-side validation using Joi schemas
- **XSS Protection**: HTML sanitization to prevent cross-site scripting
- **NoSQL Injection Prevention**: Sanitization of MongoDB queries
- **CSRF Protection**: Security headers with Helmet.js

## Author

**Your Name**
- GitHub: [@mpolisch](https://github.com/mpolisch)

## Acknowledgments

- Colt Steele's Web Developer Bootcamp