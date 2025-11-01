# Image Loading Debug Guide

## What I've Fixed

### 1. **Removed Unnecessary URL Construction**
Since your backend at `http://192.168.31.28:8000` is already returning **absolute URLs** (like `http://192.168.31.28:8000/media/heritage_images/1832_ywB5WY6.jpg`), we don't need to construct URLs in the frontend.

**Changed from:**
```javascript
src={heritage.images[0].image.startsWith('http') 
  ? heritage.images[0].image 
  : `${API_BASE}${heritage.images[0].image}`}
```

**To:**
```javascript
src={heritage.images[0].image}
```

### 2. **Added Comprehensive Logging**
Added detailed console logging to track image loading:
- ✅ Green checkmarks for successful image loads
- ❌ Red X marks for failed image loads with URL details
- Full API response logging

### 3. **Added CORS Support**
Added `crossOrigin="anonymous"` attribute to all `<img>` tags to handle CORS properly.

### 4. **Files Updated**
- ✅ `MapPage.jsx` - Main heritage images with detailed logging
- ✅ `AllProvince.jsx` - Site and monument images with logging
- ✅ `HeritageDetails.jsx` - Main image and thumbnails with logging

## Backend Configuration ✅

Your Django backend is correctly configured:
```python
# settings.py
CORS_ALLOW_ALL_ORIGINS = True
CORS_ALLOW_CREDENTIALS = True
MEDIA_URL = "/media/"
MEDIA_ROOT = os.path.join(BASE_DIR, "media")

# urls.py
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
```

## How to Debug

### Step 1: Open Browser Console
1. Open your React app in the browser
2. Open Developer Tools (F12)
3. Go to the **Console** tab

### Step 2: Check the Logs
You should see messages like:
```
Province data received: {id: 5, name: 'Bagmati', sites: Array(2), ...}
✅ Site image loaded: Dharara
✅ Monument image loaded: Some Monument
```

OR if images fail:
```
❌ Site image failed to load for: Dharara
Image URL: http://192.168.31.28:8000/media/heritage_images/1832_ywB5WY6.jpg
```

### Step 3: Test Image URLs Directly
1. Copy one of the image URLs from the console (e.g., `http://192.168.31.28:8000/media/heritage_images/1832_ywB5WY6.jpg`)
2. Paste it **directly in your browser's address bar**
3. If the image loads → Backend is working, but there's a frontend issue
4. If the image doesn't load → Backend issue (file doesn't exist or network problem)

### Step 4: Check Network Tab
1. Open Developer Tools (F12)
2. Go to **Network** tab
3. Reload the page
4. Filter by "Img" to see only image requests
5. Check the status codes:
   - **200** = Success ✅
   - **404** = Image file not found ❌
   - **403** = Permission denied ❌
   - **Failed** = Network issue (Can't reach 192.168.31.28) ❌

## Common Issues & Solutions

### Issue 1: Can't Connect to 192.168.31.28
**Symptom:** Console shows "Failed to load image" or Network tab shows "Failed"

**Solution:**
1. Make sure your computer and the server at `192.168.31.28` are on the **same network**
2. Try accessing `http://192.168.31.28:8000/media/heritage_images/1832_ywB5WY6.jpg` directly in browser
3. If it doesn't work, the server might not be accessible from your machine

**Quick Fix:** Update your `.env` file to use `localhost`:
```properties
VITE_API_BASE_URL="http://127.0.0.1:8000"
```
Then restart your frontend development server.

### Issue 2: 404 Not Found
**Symptom:** Network tab shows "404" status

**Solution:**
- The image file doesn't exist in the backend's `media/heritage_images/` folder
- Check if the files actually exist on the server
- Make sure the backend is serving media files correctly

### Issue 3: CORS Error
**Symptom:** Console shows "CORS policy: No 'Access-Control-Allow-Origin' header"

**Solution:** (Already configured, but if it still happens)
Update Django `settings.py`:
```python
CORS_ALLOW_ALL_ORIGINS = True
CORS_ALLOW_CREDENTIALS = True
CORS_ALLOW_HEADERS = [
    "content-type",
    "authorization",
    "x-requested-with",
]
```

### Issue 4: Wrong Server URL
**Symptom:** Images work when accessing URL directly but not in app

**Solution:**
1. Check your `frontend/.env` file:
   ```properties
   VITE_API_BASE_URL="http://192.168.31.28:8000"
   ```

2. Make sure backend is running on the same URL

3. Restart your frontend server after changing `.env`:
   ```bash
   npm run dev
   ```

## Verification Steps

Run these commands in your **backend directory**:

### 1. Check if Backend is Running
```bash
python manage.py runserver 0.0.0.0:8000
```

### 2. Check Media Files Exist
```bash
dir media\heritage_images
# or on Mac/Linux
ls media/heritage_images
```

### 3. Test API Endpoint
Open in browser:
```
http://192.168.31.28:8000/heritage/provinces/5/
```

You should see JSON with image URLs like:
```json
{
  "sites": [{
    "images": [{
      "image": "http://192.168.31.28:8000/media/heritage_images/1832_ywB5WY6.jpg"
    }]
  }]
}
```

## Expected Console Output (Success)

When everything works, you should see:
```
Province data received: {id: 5, name: 'Bagmati', code: '005', sites: Array(2), monuments: Array(0)}
✅ Site image loaded: Boudhanath Stupa
✅ Site image loaded: Dharara
```

## Next Steps

1. **Open your React app** in the browser
2. **Check the console** for the debug messages
3. **Share the console output** with me so I can help diagnose the issue
4. **Test an image URL directly** in the browser to verify backend connectivity

## Quick Test

Try this in your browser console (F12 → Console tab):
```javascript
// Test if you can fetch data
fetch('http://192.168.31.28:8000/heritage/provinces/5/')
  .then(r => r.json())
  .then(d => console.log('API Response:', d))
  .catch(e => console.error('API Error:', e));

// Test if you can load an image
const testImg = new Image();
testImg.onload = () => console.log('✅ Image loaded successfully!');
testImg.onerror = () => console.error('❌ Image failed to load!');
testImg.src = 'http://192.168.31.28:8000/media/heritage_images/1832_ywB5WY6.jpg';
```

This will help us identify exactly where the problem is!
