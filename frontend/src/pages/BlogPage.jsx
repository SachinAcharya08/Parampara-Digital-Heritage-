import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Footer from '../components/common/Footer.jsx';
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
  const [searchParams] = useSearchParams();
  const highlightId = searchParams.get('highlight');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [commentInputs, setCommentInputs] = useState({});
  const [openComments, setOpenComments] = useState({});
  const [expandedPosts, setExpandedPosts] = useState({});
  const [highlightedPost, setHighlightedPost] = useState(null);
  const postRefs = useRef({});
  
  // Post creation form state
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', body: '', category: '' });
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');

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

  // Helper function to parse tags properly
  const parseTags = (tags) => {
    if (!tags) return [];
    
    // If tags is already an array
    if (Array.isArray(tags)) {
      return tags.map(tag => {
        if (typeof tag === 'string') return tag;
        if (tag && tag.name) return tag.name;
        return String(tag);
      });
    }
    
    // If tags is a string, try to parse it
    if (typeof tags === 'string') {
      try {
        const parsed = JSON.parse(tags);
        if (Array.isArray(parsed)) return parsed;
        return [tags]; // If not array, return as single tag
      } catch {
        // If not JSON, split by comma or return as single tag
        return tags.includes(',') ? tags.split(',').map(t => t.trim()) : [tags];
      }
    }
    
    return [];
  };

  // Helper function to get author display name
  const getAuthorName = (post) => {
    // Priority: author_username > author_name > author (if not email) > 'Anonymous'
    if (post.author_username && !post.author_username.includes('@')) {
      return post.author_username;
    }
    if (post.author_name && !post.author_name.includes('@')) {
      return post.author_name;
    }
    if (post.author && !post.author.includes('@')) {
      return post.author;
    }
    // If author is an email, extract username part
    if (post.author && post.author.includes('@')) {
      return post.author.split('@')[0];
    }
    if (post.author_username && post.author_username.includes('@')) {
      return post.author_username.split('@')[0];
    }
    return 'Anonymous';
  };

  useEffect(() => {
    loadPosts();
    loadCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll to and highlight searched blog post
  useEffect(() => {
    if (highlightId && posts.length > 0) {
      const postId = parseInt(highlightId);
      const postExists = posts.find(p => p.id === postId);
      
      if (postExists) {
        setHighlightedPost(postId);
        
        // Wait for DOM to render, then scroll
        setTimeout(() => {
          const element = postRefs.current[postId];
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            // Auto-expand the post
            setExpandedPosts(prev => ({ ...prev, [postId]: true }));
          }
        }, 300);

        // Remove highlight after 3 seconds
        setTimeout(() => {
          setHighlightedPost(null);
        }, 3000);
      }
    }
  }, [highlightId, posts]);

  const loadCategories = async () => {
    try {
      // Try to load heritage categories first (some backends expose only heritage categories),
      // fallback to blog categories if heritage endpoint is missing.
      let res = await authFetch('/heritage/categories/').catch(() => null);
      
      // If heritage categories endpoint doesn't exist, try blog categories
      if (!res || !res.ok) {
        res = await authFetch('/blogs/categories/').catch(() => null);
      }
      
      if (res && res.ok) {
        const data = await res.json().catch(() => null);
        if (data) {
          setCategories(Array.isArray(data) ? data : data?.results || []);
        }
      }
    } catch (err) {
      console.error('Failed to load categories:', err);
      // Don't throw - just continue without categories
      setCategories([]);
    }
  };

  const handleAddTag = (e) => {
    e.preventDefault();
    const trimmedTag = tagInput.trim();
    if (trimmedTag && !tags.includes(trimmedTag)) {
      setTags([...tags, trimmedTag]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleTagInputKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag(e);
    }
  };

  const loadPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await authFetch('/blogs/posts/');
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.detail || data?.message || 'Failed to load posts');
      const postsData = Array.isArray(data) ? data : data?.results || [];
      
      // Debug: Log first post to check tags structure
      if (postsData.length > 0) {
        console.log('📝 Sample post data:', {
          tags: postsData[0].tags,
          tagsType: typeof postsData[0].tags,
          author: postsData[0].author,
          author_username: postsData[0].author_username,
          author_name: postsData[0].author_name
        });
      }
      
      setPosts(postsData);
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
        // Add tags - append each tag individually for FormData
        if (tags.length > 0) {
          tags.forEach(tag => {
            form.append('tag_names', tag);
          });
        }
        res = await authFetch('/blogs/posts/', {
          method: 'POST',
          body: form,
        });
      } else {
        const payload = {
          title: newPost.title.trim(),
          content: newPost.body.trim(),
        };
        if (newPost.category) {
          payload.category = newPost.category;
        }
        // Add tags array
        if (tags.length > 0) {
          payload.tag_names = tags;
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
      setTags([]);
      setTagInput('');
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
      <div className="max-w-4xl mx-auto p-6 bg-neutral-soft min-h-screen">
        <div className="flex justify-center items-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-gold mx-auto mb-4"></div>
            <p className="text-primary-base">Loading blog posts...</p>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      <Navbar />
      <main className="bg-neutral-soft">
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

        {error && (
          <div className="mb-4 bg-red-50 border-l-4 border-feature-red p-4 rounded">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-feature-red" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-feature-red font-medium">{error}</p>
                <p className="text-xs text-gray-600 mt-1">
                  Make sure your backend server is running at {API_BASE}
                </p>
                <button
                  onClick={() => {
                    setError(null);
                    loadPosts();
                  }}
                  className="mt-2 text-xs text-accent-gold hover:text-accent-gold/80 font-semibold"
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        )}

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

              {/* Tags Input */}
              <div>
                <label className="block text-sm font-medium text-primary-base mb-1">
                  Tags (Optional) - <span className="text-xs text-gray-600">Press Enter or click Add to add tags</span>
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagInputKeyDown}
                    placeholder="e.g., culture, heritage, travel"
                    className="flex-grow border-2 border-primary-base/30 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-gold"
                  />
                  <button
                    type="button"
                    onClick={handleAddTag}
                    className="bg-primary-base text-white px-4 py-2 rounded-lg hover:bg-primary-base/90 transition whitespace-nowrap"
                  >
                    Add Tag
                  </button>
                </div>
                {/* Display added tags */}
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 p-2 border-2 border-primary-base/20 rounded-lg bg-gray-50">
                    {tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 bg-accent-gold text-white px-3 py-1 rounded-full text-sm font-medium"
                      >
                        #{tag}
                        <button
                          type="button"
                          onClick={() => handleRemoveTag(tag)}
                          className="ml-1 hover:bg-white/20 rounded-full p-0.5 transition"
                          aria-label={`Remove ${tag} tag`}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </span>
                    ))}
                  </div>
                )}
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
                    setTags([]);
                    setTagInput('');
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
            <article 
              key={post.id} 
              ref={el => postRefs.current[post.id] = el}
              className={`mb-6 border-2 rounded-lg overflow-hidden bg-white shadow-lg transition-all duration-500 ${
                highlightedPost === post.id 
                  ? 'border-accent-gold ring-4 ring-accent-gold/30 shadow-2xl' 
                  : 'border-primary-base/20'
              }`}
            >
              {/* Post Header */}
              <div className="p-4 border-b border-primary-base/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent-gold/20 flex items-center justify-center text-primary-base font-bold">
                      {getAuthorName(post)[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-primary-base">{getAuthorName(post)}</p>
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
      </main>
      <Footer />
    </>
  );
};

export default BlogPage;
