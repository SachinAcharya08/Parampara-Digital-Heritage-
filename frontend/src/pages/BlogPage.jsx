import { useEffect, useState } from 'react';
import Navbar from '../components/common/Navbar.jsx';
import {
  CommentIcon,
  HeartFilledIcon,
  HeartIcon,
  ShareIcon
} from '../components/icons.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';

// API Base URL for image paths
const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

const BlogPage = () => {
  const { authFetch, user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [commentInputs, setCommentInputs] = useState({});
  const [openComments, setOpenComments] = useState({});
  const [expandedPosts, setExpandedPosts] = useState({});
  
  // Post creation form state
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', body: '', category: '' });
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [categories, setCategories] = useState([]);

  const toggleComments = (postId) => {
    setOpenComments(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const toggleReadMore = (postId) => {
    setExpandedPosts(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const getDisplayContent = (content, postId) => {
    const maxLength = 200;
    if (!content) return '';
    
    const isExpanded = expandedPosts[postId];
    if (content.length <= maxLength || isExpanded) {
      return content;
    }
    
    return content.substring(0, maxLength) + '...';
  };

  useEffect(() => {
    loadPosts();
    loadCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadCategories = async () => {
    try {
      const res = await authFetch('/heritage/categories/');
      const data = await res.json().catch(() => null);
      if (res.ok) {
        setCategories(Array.isArray(data) ? data : data?.results || []);
      }
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  };

  const loadPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await authFetch('/blogs/posts/');
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.detail || data?.message || 'Failed to load posts');
      setPosts(Array.isArray(data) ? data : data?.results || []);
    } catch (err) {
      setError(err.message || 'Unable to load posts');
    } finally {
      setLoading(false);
    }
  };

  const createPost = async (e) => {
    e.preventDefault();
    if (!user) {
      setCreateError('You must be logged in to create a post');
      return;
    }
    if (!newPost.title.trim() || !newPost.body.trim()) {
      setCreateError('Title and body are required');
      return;
    }

    setCreateLoading(true);
    setCreateError(null);


    try {
      let res;
      // If an image is provided, send as multipart/form-data
      if (imageFile) {
        const form = new FormData();
        form.append('title', newPost.title.trim());
        form.append('content', newPost.body.trim());
        if (newPost.category) {
          form.append('category', newPost.category);
        }
        form.append('thumbnail', imageFile);
        res = await authFetch('/blogs/posts/', {
          method: 'POST',
          body: form,
        });
      } else {
        const payload = {
          title: newPost.title.trim(),
          body: newPost.body.trim(),
        };
        if (newPost.category) {
          payload.category = newPost.category;
        }
        res = await authFetch('/blogs/posts/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }

      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.detail || data?.message || 'Failed to create post');

      // Reset form and close modal
      setNewPost({ title: '', body: '', category: '' });
      setImageFile(null);
      setShowCreateForm(false);

      // Reload posts to show the new one
      await loadPosts();
    } catch (err) {
      setCreateError(err.message || 'Unable to create post');
    } finally {
      setCreateLoading(false);
    }
  };

  const toggleLike = async (postId) => {
    // Optimistic UI update
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, liked_by_me: !p.liked_by_me, likes_count: p.liked_by_me ? (p.likes_count || 0) - 1 : (p.likes_count || 0) + 1 }
          : p
      )
    );

    try {
      const res = await authFetch(`/blogs/posts/${postId}/like/`, { method: 'POST' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.detail || data?.message || 'Failed to like post');
      }
    } catch (err) {
      // revert optimistic update on error
      setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, liked_by_me: !p.liked_by_me, likes_count: p.liked_by_me ? (p.likes_count || 0) - 1 : (p.likes_count || 0) + 1 } : p)));
      console.error(err);
      setError(err.message || 'Like action failed');
    }
  };

  const submitComment = async (postId) => {
    const content = (commentInputs[postId] || '').trim();
    if (!content) return setError('Comment cannot be empty');
    
    // Get username from user object
    const username = user?.username || user?.name || 'Anonymous';
    
    // optimistic add with username
    const tempComment = { id: `temp-${Date.now()}`, username: username, content };
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, comments: [...(p.comments || []), tempComment] } : p)));
    setCommentInputs((s) => ({ ...s, [postId]: '' }));

    try {
      const res = await authFetch(`/blogs/posts/${postId}/comment/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.detail || data?.message || 'Failed to add comment');

      // replace temp comment with server comment if provided
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? { ...p, comments: [...(p.comments || []).filter((c) => !String(c.id).startsWith('temp-')), ...(Array.isArray(data) ? data : [data])] }
            : p
        )
      );
    } catch (err) {
      // remove temp comment on error
      setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, comments: (p.comments || []).filter((c) => !String(c.id).startsWith('temp-')) } : p)));
      setError(err.message || 'Comment failed');
      console.error(err);
    }
  };

  if (loading) return (
    <>
      <Navbar />
      <div className="p-6">Loading posts...</div>
    </>
  );
  if (error) console.error(error);

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto p-6 bg-neutral-soft min-h-screen">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-semibold text-primary-base">Blog</h1>
          {user && (
            <button
              onClick={() => setShowCreateForm(true)}
              className="bg-accent-gold text-white px-4 py-2 rounded-lg hover:bg-accent-gold/90 transition"
            >
              Create Post
            </button>
          )}
        </div>

        {error && <div className="mb-4 text-feature-red bg-red-50 p-3 rounded border border-feature-red">{error}</div>}

        {/* Create Post Form */}
        {showCreateForm && (
          <div className="mb-6 border-2 border-primary-base/20 rounded-lg p-4 bg-white shadow-md">
            <h2 className="text-xl font-bold text-primary-base mb-3">New Post</h2>
            {createError && <div className="mb-3 text-feature-red bg-red-50 p-3 rounded border border-feature-red">{createError}</div>}
            <form onSubmit={createPost} className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-primary-base mb-1">Title</label>
                <input
                  type="text"
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  className="w-full border-2 border-primary-base/30 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-gold"
                  required
                />
              </div>

              {categories.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-primary-base mb-1">Category (Optional)</label>
                  <select
                    value={newPost.category}
                    onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                    className="w-full border-2 border-primary-base/30 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-gold"
                  >
                    <option value="">Select a category...</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-primary-base mb-1">Content</label>
                <textarea
                  value={newPost.body}
                  onChange={(e) => setNewPost({ ...newPost, body: e.target.value })}
                  className="w-full border-2 border-primary-base/30 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-gold"
                  rows="5"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-primary-base mb-1">Image (Optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files[0])}
                  className="w-full border-2 border-primary-base/30 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-gold"
                />
                {imageFile && <p className="mt-1 text-sm text-primary-base/70">Selected: {imageFile.name}</p>}
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={createLoading}
                  className="bg-accent-gold text-white px-4 py-2 rounded-lg hover:bg-accent-gold/90 disabled:bg-gray-400 transition"
                >
                  {createLoading ? 'Creating...' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateForm(false);
                    setNewPost({ title: '', body: '', category: '' });
                    setImageFile(null);
                    setCreateError(null);
                  }}
                  className="bg-primary-base/10 text-primary-base px-4 py-2 rounded-lg hover:bg-primary-base/20 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Posts List */}
        {posts.length === 0 ? (
          <div className="text-primary-base/70">No posts found.</div>
        ) : (
          posts.map((post) => (
            <article key={post.id} className="mb-6 border-2 border-primary-base/20 rounded-lg overflow-hidden bg-white shadow-lg">
              {/* Post Header */}
              <div className="p-4 border-b border-primary-base/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent-gold/20 flex items-center justify-center text-primary-base font-bold">
                      {(post.author_username || post.author || 'U')[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-primary-base">{post.author_username || post.author || 'Anonymous'}</p>
                      <p className="text-xs text-primary-base/60">{new Date(post.created_at || Date.now()).toLocaleDateString()}</p>
                    </div>
                  </div>
                  {post.category && (
                    <span className="inline-block bg-accent-gold/20 text-accent-gold text-xs font-semibold px-3 py-1 rounded-full">
                      {post.category_name || `Category ${post.category}`}
                    </span>
                  )}
                </div>
              </div>

              {/* Post Content */}
              <div className="px-4 py-3">
                <h2 className="text-xl font-bold text-primary-base mb-2">{post.title}</h2>
                <p className="text-primary-base/90 leading-relaxed whitespace-pre-wrap">
                  {getDisplayContent(post.body || post.content, post.id)}
                </p>
                {(post.body || post.content)?.length > 200 && (
                  <button
                    onClick={() => toggleReadMore(post.id)}
                    className="mt-2 text-accent-gold hover:text-accent-gold/80 font-semibold text-sm transition"
                  >
                    {expandedPosts[post.id] ? 'Read Less' : 'Read More'}
                  </button>
                )}
              </div>
              
              {/* Post Image */}
              {post.thumbnail && (
                <div className="w-full">
                  <img 
                    src={post.thumbnail.startsWith('http') ? post.thumbnail : `${API_BASE}${post.thumbnail}`} 
                    alt={post.title}
                    className="w-full h-auto max-h-96 object-cover"
                    onError={(e) => {
                      console.error('Image failed to load:', post.thumbnail);
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              )}

              {/* Like/Comment Stats */}
              <div className="px-4 py-2 flex justify-between items-center text-sm text-primary-base/70 border-b border-primary-base/10">
                <div className="flex items-center gap-1">
                  <HeartFilledIcon className="w-4 h-4 text-accent-terracotta" />
                  <span>{post.likes_count || 0}</span>
                </div>
                <button
                  onClick={() => toggleComments(post.id)}
                  className="flex items-center gap-1 hover:text-primary-base transition"
                >
                  <CommentIcon className="w-4 h-4" />
                  <span>{(post.comments || []).length} comment{(post.comments || []).length !== 1 ? 's' : ''}</span>
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex border-b border-primary-base/10">
                <button
                  onClick={() => toggleLike(post.id)}
                  className={`flex-1 flex justify-center items-center gap-2 py-3 transition ${
                    post.liked_by_me 
                      ? 'text-accent-terracotta hover:bg-accent-terracotta/5' 
                      : 'text-primary-base/70 hover:bg-primary-base/5'
                  }`}
                >
                  {post.liked_by_me ? (
                    <HeartFilledIcon className="w-5 h-5" />
                  ) : (
                    <HeartIcon className="w-5 h-5" />
                  )}
                  <span className="font-semibold">{post.liked_by_me ? 'Liked' : 'Like'}</span>
                </button>
                
                <button
                  onClick={() => toggleComments(post.id)}
                  className="flex-1 flex justify-center items-center gap-2 py-3 text-primary-base/70 hover:bg-primary-base/5 transition"
                >
                  <CommentIcon className="w-5 h-5" />
                  <span className="font-semibold">Comment</span>
                </button>
                
                <button className="flex-1 flex justify-center items-center gap-2 py-3 text-primary-base/70 hover:bg-primary-base/5 transition">
                  <ShareIcon className="w-5 h-5" />
                  <span className="font-semibold">Share</span>
                </button>
              </div>

              {/* Comments Section - Only show when opened */}
              {openComments[post.id] && (
                <div className="p-4 bg-neutral-soft/30">
                  <div className="space-y-3 mb-4">
                    {(post.comments || []).length === 0 ? (
                      <p className="text-sm text-primary-base/60 text-center py-2">No comments yet. Be the first to comment!</p>
                    ) : (
                      (post.comments || []).map((c) => (
                        <div key={c.id} className="bg-white rounded-lg p-3 border border-primary-base/10">
                          <div className="text-sm font-semibold text-primary-base">
                            {c.user_username || c.username || c.author || c.user?.username || 'Anonymous'}
                          </div>
                          <div className="text-sm text-primary-base/80 mt-1">{c.content}</div>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="flex gap-2">
                    <input
                      value={commentInputs[post.id] || ''}
                      onChange={(e) => setCommentInputs((s) => ({ ...s, [post.id]: e.target.value }))}
                      placeholder="Write a comment..."
                      className="flex-1 border-2 border-primary-base/30 p-2 rounded-full px-4 focus:outline-none focus:ring-2 focus:ring-accent-gold bg-white"
                    />
                    <button 
                      onClick={() => submitComment(post.id)} 
                      className="bg-accent-gold text-white px-5 py-2 rounded-full hover:bg-accent-gold/90 transition font-semibold"
                    >
                      Post
                    </button>
                  </div>
                </div>
              )}
            </article>
          ))
        )}
      </div>
    </>
  );
};

export default BlogPage;
