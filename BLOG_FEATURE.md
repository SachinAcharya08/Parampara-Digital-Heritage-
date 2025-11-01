# Blog Feature Documentation

## Overview
The BlogPage component provides a complete blog platform with authentication, post creation, likes, and comments.

## Features Implemented

### 1. **Navigation & Layout**
- ✅ Navbar and Footer integration
- ✅ Responsive full-page layout with `min-h-screen`
- ✅ Modern, clean UI with TailwindCSS

### 2. **Authentication Integration**
- ✅ Uses `useAuth` hook from AuthContext
- ✅ Shows "Create Post" button only for authenticated users
- ✅ Shows login prompt for unauthenticated users
- ✅ Authenticated API requests with Bearer token

### 3. **Post Creation**
- ✅ Modal-based post creation form
- ✅ Title and body input fields
- ✅ Form validation (required fields)
- ✅ Loading states during submission
- ✅ Error handling with user feedback
- ✅ Auto-refresh posts list after creation
- ✅ Form reset on successful submission

### 4. **Post Display**
- ✅ Card-based layout for each post
- ✅ Shows title, author, and content
- ✅ Like/Unlike functionality with optimistic UI updates
- ✅ Like counter display
- ✅ Comment count display

### 5. **Comments System**
- ✅ Display all comments for each post
- ✅ Comment input field
- ✅ Submit comment functionality
- ✅ Shows commenter name
- ✅ Temporary comment handling with optimistic updates

## API Endpoints Used

### Posts
- `GET /posts/` - Fetch all blog posts
- `POST /posts/` - Create a new post (requires authentication)
  ```json
  {
    "title": "Post Title",
    "body": "Post content..."
  }
  ```

### Likes
- `POST /posts/{id}/like/` - Toggle like on a post (requires authentication)

### Comments
- `POST /posts/{id}/comments/` - Add a comment to a post (requires authentication)
  ```json
  {
    "content": "Comment text..."
  }
  ```

## Expected API Response Structure

### Post Object
```json
{
  "id": 1,
  "title": "Post Title",
  "body": "Post content",
  "author": "username",
  "likes_count": 5,
  "liked_by_me": true,
  "comments": [
    {
      "id": 1,
      "content": "Comment text",
      "author": "commenter_name"
    }
  ]
}
```

## Component State

### Post Creation State
- `showCreateForm` - Boolean to toggle create modal
- `newPost` - Object with `title` and `body` fields
- `createLoading` - Loading state for post creation
- `createError` - Error message for post creation

### Posts State
- `posts` - Array of post objects
- `loading` - Loading state for fetching posts
- `error` - Error message for fetching posts
- `commentInputs` - Object mapping post IDs to comment input values

## User Experience

### Authenticated Users Can:
- ✅ View all blog posts
- ✅ Create new posts
- ✅ Like/unlike posts
- ✅ Comment on posts
- ✅ See their own username in the navbar

### Unauthenticated Users Can:
- ✅ View all blog posts
- ✅ See like and comment counts
- ❌ Cannot create posts (shows login prompt)
- ❌ Cannot like posts
- ❌ Cannot comment

## UI Components

### Header Section
- Page title: "Blog Posts"
- Create Post button (authenticated users only)
- Login prompt (unauthenticated users)

### Create Post Modal
- Full-screen overlay with centered modal
- Title input field
- Body textarea (200px min height)
- Cancel and Create buttons
- Error message display
- Close button (×)

### Post Cards
- White background with border and shadow
- Hover effect (increased shadow)
- Title (2xl, bold)
- Author byline
- Content with preserved whitespace
- Like button with emoji and count
- Comment count with emoji
- Comments section with gray background

### Comments Section
- "Comments" heading
- List of comments in gray boxes
- Comment input field
- Blue "Comment" button

## Styling

### Color Scheme
- **Primary Green**: `bg-green-600` / `hover:bg-green-700` (Create button)
- **Blue**: `bg-blue-600` / `hover:bg-blue-700` (Comment button)
- **Red**: `bg-red-500` / `hover:bg-red-600` (Liked state)
- **Gray**: Various shades for backgrounds and text
- **White**: Post cards background

### Emojis Used
- ❤️ Liked posts
- 🤍 Not liked posts
- 💬 Comments indicator

## Route Configuration

Add to `App.jsx`:
```jsx
import BlogPage from './pages/BlogPage.jsx';

<Route path="/blog" element={<BlogPage />} />
```

## Testing Checklist

### Before Testing
- [ ] Ensure backend API is running
- [ ] Set `VITE_API_BASE_URL` in `.env` file
- [ ] Ensure `/posts/` endpoints are working

### Authentication Tests
- [ ] View blog as unauthenticated user
- [ ] Login and verify Create Post button appears
- [ ] Logout and verify button is hidden

### Post Creation Tests
- [ ] Click "Create Post" button
- [ ] Enter title and body
- [ ] Submit form successfully
- [ ] Verify new post appears at top of list
- [ ] Test validation (empty fields)
- [ ] Test error handling (API errors)
- [ ] Test Cancel button

### Like Tests
- [ ] Like a post and verify count increases
- [ ] Unlike a post and verify count decreases
- [ ] Verify liked state persists on refresh
- [ ] Test optimistic UI update
- [ ] Test error rollback

### Comment Tests
- [ ] Add a comment to a post
- [ ] Verify comment appears in list
- [ ] Verify comment count updates
- [ ] Test empty comment validation

### UI/UX Tests
- [ ] Responsive design on mobile
- [ ] Modal overlay clicks outside
- [ ] Loading states display correctly
- [ ] Error messages are clear
- [ ] Navigation works properly

## Troubleshooting

### Issue: "You must be logged in to create a post"
**Solution**: Login through the `/login` page and verify token is stored.

### Issue: Posts not loading
**Solution**: 
1. Check API endpoint is correct
2. Verify backend is running
3. Check browser console for errors
4. Verify `/posts/` endpoint returns array

### Issue: Create Post button not showing
**Solution**: 
1. Verify user is authenticated
2. Check AuthContext is providing `user` object
3. Verify localStorage has 'token' and 'user'

### Issue: Comments not submitting
**Solution**:
1. Check `/posts/{id}/comments/` endpoint is working
2. Verify request includes authentication header
3. Check backend expects `content` field in body

## Future Enhancements

Potential improvements:
- [ ] Edit/Delete own posts
- [ ] Rich text editor for post content
- [ ] Image uploads
- [ ] Post categories/tags
- [ ] Search and filter posts
- [ ] Pagination for posts
- [ ] User profiles
- [ ] Post drafts
- [ ] Share posts
- [ ] Notifications

## Files Modified

1. **frontend/src/pages/BlogPage.jsx** - Complete rewrite with auth and create functionality
2. **frontend/src/App.jsx** - Updated to use BlogPage component
