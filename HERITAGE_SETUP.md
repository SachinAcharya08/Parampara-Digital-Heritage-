# Heritage Site Details Feature - Setup Guide

## 🎉 Features Implemented

### 1. **Interactive Province Map**
- Click on any province in the Nepal map
- Navigates to `/all-province?id={provinceId}`
- Displays all heritage sites and monuments in that province

### 2. **Heritage Details Page**
- Click on any heritage site or monument card
- Shows complete information about the heritage site
- Includes image gallery with navigation
- Displays Google Maps location
- Shows all metadata (timeline, phase, dates, etc.)

### 3. **Google Maps Integration**
- Embedded Google Map showing exact location
- Fallback to "Open in Google Maps" button if API key not configured
- Shows coordinates and location details

---

## 🚀 Setup Instructions

### Step 1: Configure Environment Variables

1. Copy the `.env.example` file to `.env`:
   ```bash
   cd frontend
   cp .env.example .env
   ```

2. Get a Google Maps API Key:
   - Go to [Google Cloud Console](https://console.cloud.google.com/google/maps-apis)
   - Create a new project or select existing one
   - Enable **Maps Embed API**
   - Create credentials (API Key)
   - Copy the API key

3. Update your `.env` file:
   ```env
   VITE_API_BASE_URL=http://127.0.0.1:8000
   VITE_GOOGLE_MAPS_API_KEY=YOUR_ACTUAL_API_KEY_HERE
   ```

### Step 2: Backend API Endpoint

Make sure your backend has this endpoint:
```
GET /heritage/sites/{id}/
```

Expected response format:
```json
{
  "id": "uuid",
  "name": "Heritage Site Name",
  "category_name": "Category",
  "province_name": "Province Name",
  "description": "Description",
  "latitude": "27.123456",
  "longitude": "85.123456",
  "current_condition": "G",
  "images": [
    {
      "id": "uuid",
      "image": "http://example.com/image.jpg",
      "description": "Image description",
      "timeline_info": "Timeline",
      "phase": "Phase info",
      "date_start": "2025-01-01",
      "date_end": "2025-12-31",
      "created_at": "2025-10-31T20:17:36.111407Z"
    }
  ]
}
```

---

## 📋 How It Works

### User Flow:
1. **Home Page** → Click on Nepal Map
2. **Province View** (`/all-province?id=1`) → Shows all sites in province
3. **Click Heritage Card** → Navigate to details
4. **Heritage Details** (`/heritage/{id}`) → Shows complete information with map

### Routes Added:
- `/all-province` - Province heritage list
- `/heritage/:id` - Individual heritage details

---

## 🎨 Features on Heritage Details Page

### Information Displayed:
- ✅ Heritage site name
- ✅ Category
- ✅ Province
- ✅ Current condition (Good/Fair/Poor badge)
- ✅ Full description
- ✅ Coordinates (Latitude/Longitude)
- ✅ Heritage ID

### Image Gallery:
- ✅ Main image display
- ✅ Thumbnail navigation
- ✅ Image counter dots
- ✅ Image metadata (description, timeline, phase, dates)
- ✅ Fallback for broken images

### Google Maps:
- ✅ Embedded map with exact location
- ✅ Pin on heritage site location
- ✅ "View in Google Maps" external link
- ✅ Fallback UI if API key not configured

---

## 🛠️ Troubleshooting

### If Map Doesn't Show:
1. Check if `VITE_GOOGLE_MAPS_API_KEY` is set in `.env`
2. Verify the API key is valid
3. Ensure **Maps Embed API** is enabled in Google Cloud Console
4. Check browser console for API errors

### If Images Don't Load:
- Images will show placeholder if URL is broken
- Check if backend image URLs are accessible
- Verify CORS settings on backend

### If Navigation Doesn't Work:
- Make sure all routes are configured in `App.jsx`
- Check browser console for routing errors
- Verify React Router is properly installed

---

## 📦 Files Created/Modified

### New Files:
- ✅ `src/pages/HeritageDetails.jsx` - Heritage details page
- ✅ `frontend/.env.example` - Environment variables template

### Modified Files:
- ✅ `src/pages/AllProvince.jsx` - Added click navigation
- ✅ `src/App.jsx` - Added `/heritage/:id` route
- ✅ `src/components/NepalMap.jsx` - Made provinces clickable

---

## 🎯 Next Steps (Optional Enhancements)

1. **Add Share Functionality** - Share heritage sites on social media
2. **Add Favorites** - Let users save favorite sites
3. **Add Comments/Reviews** - User-generated content
4. **Add AR View** - Augmented reality for historical reconstruction
5. **Add Audio Guide** - Audio descriptions for heritage sites
6. **Add Virtual Tour** - 360° image viewing
7. **Add Print/PDF Export** - Generate printable heritage information

---

## 💡 Tips

- Without Google Maps API key, users can still click "Open in Google Maps" to view location
- The app works perfectly without API key, just shows a fallback UI
- All images have error handling with placeholder fallbacks
- Responsive design works on mobile, tablet, and desktop

---

## 🎨 UI/UX Features

- Smooth hover animations on cards
- Card lift effect on hover
- Color-coded condition badges
- Image gallery with smooth transitions
- Back button for easy navigation
- Loading states for better UX
- Error handling with user-friendly messages

Enjoy exploring Nepal's heritage! 🏛️✨
