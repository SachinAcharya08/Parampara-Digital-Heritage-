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

**Parampara** is a comprehensive digital heritage preservation platform designed to document, showcase, and preserve Nepal's rich cultural heritage. The platform connects heritage site### 2. Heritage Timeline Animation

The HeritageTimeline component uses CSS 3D transforms to create a smooth vertical carousel:

```css
transform: rotateX(angle)deg;
transition: transform 0.7s ease-in-out;
```

- **Perspective**: Creates 3D depth effect
- **TranslateZ**: Positions images in 3D space
- **BackfaceVisibility**: Hides non-visible sides
- **Smooth Easing**: ease-in-out for natural motion
- **Fixed Height**: Prevents layout shift with scrollable content

**Layout Structure:**
```jsx
<div style={{ minHeight: '400px' }}>
  {/* 3D Carousel */}
  <div className="h-48 md:h-40 overflow-y-auto">
    {/* Scrollable description */}
  </div>
</div>
```

### 3. Google Maps Embed System

Flexible map integration that handles multiple embed formats:

```javascript
// Handles both iframe HTML and direct URLs
const extractMapSrc = (embedLink) => {
  if (embedLink.startsWith('http')) return embedLink;
  const srcMatch = embedLink.match(/src="([^"]+)"/);
  return srcMatch ? srcMatch[1] : null;
};
```

**Map Display:**
- Responsive iframe with 450px height
- Border-0 for seamless integration
- Full-width on mobile, half-width on desktop (side-by-side with description)
- Debug panel shows when embed_link is missing or invalid

### 4. Interactive Province Mapnts, artisan marketplaces, and educational content in one centralized location.

### Mission
Preserving Digital Heritage for Future Generations through technology, community engagement, and cultural documentation.

---

## ✨ Features

### 🏛️ Heritage Site Management
- **Interactive Province Map**: Explore heritage sites across Nepal's 7 provinces
- **Detailed Site Information**: Comprehensive data including:
  - **Location coordinates and embedded Google Maps**
  - **Historical timelines with 3D image carousel**
  - **Interactive quiz for educational engagement**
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
- **Fixed-Height Layout**: Consistent display with scrollable content

### 🧠 Interactive Heritage Quiz
- **Dynamic Question Generation**: Auto-generates 5 questions from heritage data
- **Multiple Question Types**:
  - Heritage site name and location
  - Province and district information
  - Historical timeline events (earliest, phases, dates)
  - Current condition and category
- **Progress Tracking**: Visual progress bar and score display
- **Immediate Feedback**: Shows correct/incorrect answers with explanations
- **Results Screen**: Pass/fail criteria (60% threshold) with percentage score
- **Restart Capability**: Take the quiz multiple times

### 🗺️ Google Maps Integration
- **Embedded Maps**: Google Maps iframe integration for each heritage site
- **Dynamic Embed Links**: Automatically extracts and displays map from backend data
- **Fallback Handling**: Debug information for missing or invalid map data
- **Responsive Maps**: Full-width maps that adapt to screen sizes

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
│   │   │   ├── CreateArea.jsx
│   │   │   ├── EventCard.jsx
│   │   │   ├── FeaturedPost.jsx
│   │   │   ├── Gemini.js
│   │   │   ├── HeritageTimeline.jsx  # 3D Timeline Component
│   │   │   ├── HeritageQuiz.jsx      # Interactive Quiz Component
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
  "name": "Boudhanath Stupa",
  "description": "Historical site description...",
  "category": {
    "id": 1,
    "name": "Temple"
  },
  "category_name": "Temple",
  "province_name": "Bagmati Province",
  "district": "Kathmandu",
  "latitude": 27.700650,
  "longitude": 85.312300,
  "embed_link": "<iframe src=\"https://www.google.com/maps/embed?pb=...\"></iframe>",
  "current_condition": "G",
  "thumbnail": "https://example.com/thumbnail.jpg",
  "tags": [
    {
      "id": 1,
      "name": "UNESCO World Heritage"
    }
  ],
  "images": [
    {
      "id": 1,
      "image": "https://example.com/image.jpg",
      "description": "Image description",
      "timeline_info": "Construction Period",
      "phase": "Foundation Phase",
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

### HeritageQuiz Component

An interactive educational quiz component that generates dynamic questions from heritage site data.

**Location:** `frontend/src/components/HeritageQuiz.jsx`

**Props:**
```jsx
<HeritageQuiz 
  heritageData={{
    name: string,
    district: string,
    province_name: string,
    current_condition: string,
    category: { name: string },
    images: [
      {
        id: number,
        timeline_info: string,
        phase: string,
        date_start: string,
        date_end: string,
        description: string
      }
    ]
  }}
/>
```

**Features:**
- Dynamic question generation (max 5 questions per quiz)
- 9 different question types:
  - Heritage site name
  - Location (district)
  - Province
  - Earliest timeline event
  - Timeline phase identification
  - Timeline event dates
  - Timeline event descriptions
  - Current condition
  - Heritage category
- Progress tracking with visual progress bar
- Immediate answer feedback (correct/incorrect)
- Score tracking and percentage calculation
- Pass/fail results (60% threshold)
- Restart quiz functionality
- Responsive design

**Question Generation:**
```javascript
// Questions are randomly generated and shuffled
// Each quiz shows 5 questions from available question types
const questions = generateQuestions(); // Returns shuffled questions
```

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

**Fixed-Height Design:**
- Container: Minimum 400px height
- Description area: Fixed height with scroll (h-48 on mobile, h-40 on desktop)
- Title: Line-clamp-2 to prevent overflow
- Prevents layout shift with variable content lengths

### Google Maps Integration

Dynamic Google Maps embedding for heritage site locations.

**Location:** `frontend/src/pages/HeritageDetails.jsx`

**Features:**
- Extracts iframe src from backend `embed_link` field
- Supports both direct URLs and iframe HTML strings
- Fallback debug panel for missing/invalid map data
- Responsive map sizing
- Side-by-side layout with site description

**Map Extraction Function:**
```javascript
const extractMapSrc = (embedLink) => {
  if (!embedLink || embedLink === "0") return null;
  if (embedLink.startsWith('http')) return embedLink; // Direct URL
  const srcMatch = embedLink.match(/src="([^"]+)"/); // Extract from iframe
  return srcMatch ? srcMatch[1] : null;
};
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

**Primary Fonts:**
- **Body Text**: Poppins (300, 400, 500, 600, 700)
- **Headings**: Montserrat (400, 500, 600, 700, 800)
- **Devanagari Text**: Noto Serif Devanagari (400, 500, 600, 700, 800)

**Implementation:**
```css
/* Global Typography - index.css */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Montserrat:wght@400;500;600;700;800&family=Noto+Serif+Devanagari:wght@400;500;600;700;800&display=swap');

h1, h2, h3, h4, h5, h6 {
  font-family: 'Montserrat', sans-serif;
}

body {
  font-family: 'Poppins', sans-serif;
}
```

**Tailwind Configuration:**
```javascript
// tailwind.config.js
theme: {
  fontFamily: {
    'sans': ['Poppins', 'sans-serif'],
    'heading': ['Montserrat', 'sans-serif'],
  }
}
```

**Usage in Components:**
```jsx
<h1 className="font-heading">Heading Text</h1>
<p className="font-sans">Body text</p>
<span style={{ fontFamily: "'Noto Serif Devanagari', serif" }}>परम्परा</span>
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

### 1. Interactive Heritage Quiz System

The HeritageQuiz component provides an engaging educational experience:

**Dynamic Question Generation:**
```javascript
// Automatically generates questions from heritage data
const generateQuestions = () => {
  // Creates 9 types of questions
  // Returns shuffled array of 5 questions
  return questions.sort(() => Math.random() - 0.5).slice(0, 5);
};
```

**Question Flow:**
1. User selects an answer → Highlights selection
2. Click "Next Question" button → Shows result (correct/incorrect)
3. After 2 seconds → Automatically advances to next question
4. Final question → Shows results screen with score

**Scoring System:**
- Each correct answer = 1 point
- Pass threshold = 60% (3/5 questions)
- Visual feedback with color-coded results
- Option to restart and try again

### 2. Heritage Timeline Animation

The HeritageTimeline component uses CSS 3D transforms to create a smooth vertical carousel:

```css
transform: rotateX(angle)deg;
transition: transform 0.7s ease-in-out;
```

- **Perspective**: Creates 3D depth effect
- **TranslateZ**: Positions images in 3D space
- **BackfaceVisibility**: Hides non-visible sides
- **Smooth Easing**: ease-in-out for natural motion

### 4. Interactive Province Map

SVG-based map with clickable provinces that navigate to filtered heritage sites.

### 5. Responsive Typography System

Global font system with three carefully selected typefaces:

```css
/* Poppins for body text - Clean and readable */
/* Montserrat for headings - Bold and authoritative */
/* Noto Serif Devanagari for Nepali text - Cultural authenticity */
```

**Benefits:**
- Consistent visual hierarchy across all pages
- Improved readability on all devices
- Cultural representation with Devanagari support
- Professional and modern aesthetic

### 6. Search & Filter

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

**Quiz Not Working**: Ensure buttons have `type="button"` and check console for errors

**Map Not Displaying**: Verify `embed_link` field contains valid Google Maps iframe or URL

---

## 🎯 Recent Updates

### Version 2.0 Features (November 2024)

✨ **Interactive Heritage Quiz**
- Dynamic question generation from heritage data
- 9 different question types including timeline-based questions
- Progress tracking and immediate feedback
- Pass/fail scoring system with 60% threshold
- Optimized to 5 questions for better performance

🗺️ **Google Maps Integration**
- Embedded Google Maps for each heritage site
- Flexible embed link parsing (iframe or direct URL)
- Responsive map layout
- Debug panel for troubleshooting

🎨 **Enhanced Typography**
- Global font system: Poppins + Montserrat + Noto Serif Devanagari
- Consistent styling across all components
- Improved readability and visual hierarchy
- Cultural authenticity with Devanagari support

🔧 **UI/UX Improvements**
- Fixed-height timeline section to prevent layout shifts
- Scrollable descriptions for long content
- Logo now clickable to navigate home
- Side-by-side description and map layout
- Removed chatbot for cleaner interface
- Fixed blog routing issues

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
