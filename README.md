# Parampara - Digital Heritage Preservation Platform

![Parampara Logo](frontend/src/assets/logo.png)

## 📖 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [API Documentation](#api-documentation)
- [Component Documentation](#component-documentation)
- [Design System](#design-system)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

**Parampara** is a comprehensive digital heritage preservation platform designed to document, showcase, and preserve Nepal's rich cultural heritage. The platform connects heritage sites, cultural events, artisan marketplaces, and educational content in one centralized location.

### Mission
Preserving Digital Heritage for Future Generations through technology, community engagement, and cultural documentation.

---

## ✨ Features

### 🏛️ Heritage Site Management
- **Interactive Province Map**: Explore heritage sites across Nepal's 7 provinces
- **Detailed Site Information**: Comprehensive data including:
  - Location coordinates and maps
  - Historical timelines with 3D image carousel
  - Current condition status
  - Category classification
  - Photo galleries with metadata

### 🎭 Historical Timeline Component
- **3D Carousel Animation**: Smooth, elegant vertical rotation
- **Rich Timeline Data**: 
  - Historical phases and periods
  - Date ranges (start/end dates)
  - Detailed descriptions
  - Timeline-specific images
- **Touch/Swipe Support**: Mobile-friendly navigation
- **Responsive Design**: Adapts to all screen sizes

### 📅 Events Management
- **Upcoming Events**: Track cultural events and festivals
- **Event Details**: Complete information with dates, locations, and descriptions
- **Search Functionality**: Filter events by title or location
- **Event Categories**: Categorized by type and region

### 📝 Blog System
- **Content Management**: Create, edit, and publish blog posts
- **Rich Media Support**: Images and formatted text
- **Comment System**: User engagement and discussions
- **Categories & Tags**: Organized content discovery

### 🛍️ Artisan Marketplace
- **Product Listings**: Showcase traditional crafts and products
- **Artisan Profiles**: Connect with local craftspeople
- **Product Details**: Images, descriptions, and pricing
- **Shopping Experience**: Browse and discover heritage products

### 👤 User Authentication
- **Secure Login/Signup**: User account management
- **Profile Management**: Personalized user experience
- **Role-based Access**: Different permissions for users and admins

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18+ with Vite
- **Routing**: React Router DOM v6
- **Styling**: Tailwind CSS 3.x
- **State Management**: React Hooks (useState, useEffect, useContext)
- **HTTP Client**: Fetch API
- **Build Tool**: Vite
- **Package Manager**: npm

### Backend
- **Framework**: Django 4.x / Django REST Framework
- **Database**: PostgreSQL (assumed)
- **API**: RESTful API
- **Authentication**: Django Auth / JWT (assumed)
- **Admin Panel**: Django Admin

### Key Dependencies
```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "react-router-dom": "^6.x",
  "tailwindcss": "^3.x",
  "prop-types": "^15.x"
}
```

---

## 📁 Project Structure

```
CodeSeekerz/
├── frontend/
│   ├── src/
│   │   ├── assets/          # Images, logos, and static files
│   │   │   ├── logo.png
│   │   │   └── heritage-images/
│   │   ├── components/      # Reusable React components
│   │   │   ├── common/      # Shared components
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── EventCard.jsx
│   │   │   │   └── PhotoSlideshow.jsx
│   │   │   ├── BlogPostCard.jsx
│   │   │   ├── Chatbot.jsx
│   │   │   ├── CreateArea.jsx
│   │   │   ├── EventCard.jsx
│   │   │   ├── FeaturedPost.jsx
│   │   │   ├── Gemini.js
│   │   │   ├── HeritageTimeline.jsx  # 3D Timeline Component
│   │   │   ├── icons.jsx
│   │   │   ├── NepalMap.jsx
│   │   │   └── SubscriptionForm.jsx
│   │   ├── contexts/        # React Context providers
│   │   │   └── AuthContext.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── AllProvince.jsx
│   │   │   ├── HeritageDetails.jsx
│   │   │   ├── BlogPage.jsx
│   │   │   ├── EventsPage.jsx
│   │   │   ├── EventDetailPage.jsx
│   │   │   ├── Marketplace.jsx
│   │   │   ├── MarketplaceProduct.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── ProfilePage.jsx
│   │   ├── styles/          # CSS files
│   │   │   └── index.css
│   │   ├── App.jsx          # Main App component
│   │   └── main.jsx         # Entry point
│   ├── public/              # Public assets
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── digi_heritage-backend/   # Django backend
│   ├── src/
│   │   ├── apps/
│   │   │   ├── auth/        # Authentication app
│   │   │   ├── blogs/       # Blog management
│   │   │   ├── event/       # Events management
│   │   │   ├── heritage/    # Heritage sites
│   │   │   ├── marketplace/ # Marketplace
│   │   │   └── common/      # Common utilities
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── manage.py
│   └── requirements.txt
└── README.md
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18+ recommended)
- Python 3.9+
- PostgreSQL (or your preferred database)
- npm or yarn

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
Create a `.env` file in the `frontend` directory:
```env
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

4. **Start development server**
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Backend Setup

1. **Navigate to backend directory**
```bash
cd digi_heritage-backend
```

2. **Create virtual environment**
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install dependencies**
```bash
pip install -r requirements.txt
```

4. **Configure database**
Update `settings.py` with your database credentials

5. **Run migrations**
```bash
python manage.py migrate
```

6. **Create superuser (optional)**
```bash
python manage.py createsuperuser
```

7. **Start development server**
```bash
python manage.py runserver
```

The API will be available at `http://127.0.0.1:8000`

### Build for Production

```bash
cd frontend
npm run build
```

---

## 🔌 API Documentation

### Base URL
```
http://127.0.0.1:8000
```

### Heritage Sites Endpoints

#### Get All Heritage Sites
```http
GET /heritage/sites/
```

#### Get Heritage Site by ID
```http
GET /heritage/sites/{id}/
```

**Response Example:**
```json
{
  "id": 1,
  "name": "Parampara",
  "description": "Historical site description...",
  "category_name": "Temple",
  "province_name": "Province 1",
  "latitude": 27.700650,
  "longitude": 85.312300,
  "current_condition": "G",
  "images": [
    {
      "id": 1,
      "image": "https://example.com/image.jpg",
      "description": "Image description",
      "timeline_info": "1850s",
      "phase": "Construction Phase",
      "date_start": "1850",
      "date_end": "1860"
    }
  ]
}
```

### Events Endpoints

#### Get All Events
```http
GET /events/
```

#### Get Event by Slug
```http
GET /events/{slug}/
```

### Blog Endpoints

#### Get All Blog Posts
```http
GET /blogs/posts/
```

#### Get Blog Post by Slug
```http
GET /blogs/posts/{slug}/
```

### Marketplace Endpoints

#### Get All Products
```http
GET /marketplace/products/
```

#### Get Product by ID
```http
GET /marketplace/products/{id}/
```

---

## 🧩 Component Documentation

### HeritageTimeline Component

A 3D carousel component that displays historical timeline images with smooth rotation animations.

**Location:** `frontend/src/components/HeritageTimeline.jsx`

**Props:**
```jsx
<HeritageTimeline 
  heritageData={{
    name: string,
    description: string,
    images: [
      {
        id: number,
        image: string (URL),
        description: string,
        timeline_info: string,
        phase: string,
        date_start: string,
        date_end: string
      }
    ]
  }}
/>
```

**Features:**
- 3D vertical rotation with smooth easing
- Touch/swipe support for mobile
- Automatic image cycling
- Responsive design
- Accessible navigation buttons

**Customization:**
```javascript
// Animation timing (in component)
const ROTATION_STEP = 360 / totalImages;
const SWIPE_THRESHOLD = 50;
const transitionDuration = '0.7s';
```

### NepalMap Component

Interactive SVG map of Nepal's provinces with click handlers.

**Location:** `frontend/src/components/NepalMap.jsx`

**Usage:**
```jsx
<NepalMap />
```

### Navbar Component

Responsive navigation bar with logo, search, and user menu.

**Location:** `frontend/src/components/common/Navbar.jsx`

### Footer Component

Site footer with logo, navigation links, and social media icons.

**Location:** `frontend/src/components/common/Footer.jsx`

**Features:**
- White background with clean design
- Logo integration
- Multi-column layout
- Social media links
- Responsive grid

---

## 🎨 Design System

### Color Palette

```javascript
// tailwind.config.js
colors: {
  'primary-base': '#4A5A3C',        // Dark Forest Green
  'accent-gold': '#C99A45',         // Rich Temple Gold
  'accent-terracotta': '#C45E3D',   // Terracotta
  'feature-red': '#933636',         // Deep Red
  'neutral-soft': '#F5F0E8',        // Warm Beige
  'green-illustration': '#A3E3B6'   // Light Green
}
```

### Color Usage Guidelines

- **primary-base (#4A5A3C)**: Main headings, primary text, buttons
- **accent-gold (#C99A45)**: Highlights, hover states, CTAs
- **accent-terracotta (#C45E3D)**: Secondary accents, borders
- **feature-red (#933636)**: Important alerts, featured content
- **neutral-soft (#F5F0E8)**: Page backgrounds, soft containers
- **green-illustration (#A3E3B6)**: Decorative elements, success states

### Typography

```css
/* Font Families */
font-family: 'Poppins', sans-serif;      /* Body text */
font-family: 'Montserrat', sans-serif;   /* Headings */
```

### Spacing Scale

Following Tailwind's default spacing scale:
- `p-2` = 0.5rem (8px)
- `p-4` = 1rem (16px)
- `p-6` = 1.5rem (24px)
- `p-8` = 2rem (32px)

### Border Radius

```javascript
borderRadius: {
  'xl': '1.5rem',
  '2xl': '2rem'
}
```

### Component Patterns

#### Card Component
```jsx
<div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300">
  {children}
</div>
```

#### Button Component
```jsx
<button className="px-6 py-3 bg-primary-base text-white rounded-lg hover:bg-accent-gold transition-colors duration-300">
  Click Me
</button>
```

---

## 📱 Responsive Design

### Breakpoints

```javascript
// Tailwind default breakpoints
sm: '640px'   // Small devices
md: '768px'   // Tablets
lg: '1024px'  // Desktops
xl: '1280px'  // Large desktops
2xl: '1536px' // Extra large screens
```

### Mobile-First Approach

All components are designed mobile-first and scale up:

```jsx
// Example
<div className="w-full md:w-1/2 lg:w-1/3">
  {/* Full width on mobile, half on tablet, third on desktop */}
</div>
```

---

## 🔧 Configuration Files

### tailwind.config.js
Contains all Tailwind customizations including colors, spacing, and plugins.

### vite.config.js
Vite build configuration for development and production.

### package.json
Dependencies and scripts for the frontend application.

---

## 🌟 Key Features Explained

### 1. Heritage Timeline Animation

The HeritageTimeline component uses CSS 3D transforms to create a smooth vertical carousel:

```css
transform: rotateX(angle)deg;
transition: transform 0.7s ease-in-out;
```

- **Perspective**: Creates 3D depth effect
- **TranslateZ**: Positions images in 3D space
- **BackfaceVisibility**: Hides non-visible sides
- **Smooth Easing**: ease-in-out for natural motion

### 2. Interactive Province Map

SVG-based map with clickable provinces that navigate to filtered heritage sites.

### 3. Search & Filter

Real-time search functionality across multiple content types:
- Heritage sites by name/location
- Events by title/location
- Blog posts by title/content
- Products by name/category

---

## 🔐 Authentication Flow

1. User visits `/login` or `/signup`
2. Credentials sent to backend API
3. Backend validates and returns auth token
4. Token stored in AuthContext
5. Protected routes check authentication status
6. Navbar displays user profile when authenticated

---

## 📊 State Management

### Context API Usage

**AuthContext**: Manages user authentication state globally

```jsx
// Usage
import { useAuth } from '../contexts/AuthContext';

function Component() {
  const { user, login, logout } = useAuth();
  // ...
}
```

### Local State

Each page component manages its own data fetching and local state using `useState` and `useEffect`.

---

## 🐛 Debugging & Development

### Environment Variables

Create `.env` file with:
```env
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_GOOGLE_MAPS_API_KEY=your_key_here
```

### Common Issues

**CORS Errors**: Ensure Django backend has CORS configured
```python
# settings.py
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
]
```

**API Connection**: Check API_BASE_URL in environment variables

**Image Loading**: Verify image paths and CORS settings

---

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)

1. Build the project
```bash
npm run build
```

2. Deploy `dist` folder to hosting platform

3. Set environment variables in platform dashboard

### Backend Deployment (Railway/Heroku)

1. Configure production settings
2. Set up PostgreSQL database
3. Run migrations
4. Configure static files
5. Deploy using platform CLI or Git integration

---

## 📝 Contributing

### Development Workflow

1. Fork the repository
2. Create a feature branch
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. Commit your changes
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. Push to the branch
   ```bash
   git push origin feature/amazing-feature
   ```
5. Open a Pull Request

### Code Style

- Use ESLint for JavaScript/React
- Follow PEP 8 for Python
- Use Prettier for formatting
- Write meaningful commit messages

---

## 📄 License

This project is part of a hackathon submission. All rights reserved.

---

## 👥 Team

**Team CodeSeekerz**
- Repository: https://github.com/fusionstackOfficial/CodeSeekerz
- Branch: sandy

---

## 🙏 Acknowledgments

- Nepal's rich cultural heritage for inspiration
- Django and React communities for excellent documentation
- All contributors and supporters of digital heritage preservation

---

## 📞 Support

For questions or support, please open an issue on GitHub or contact the team.

---

**Made with ❤️ for preserving Nepal's heritage**
