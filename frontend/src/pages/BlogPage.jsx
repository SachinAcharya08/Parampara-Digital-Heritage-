import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';

const BlogPage = () => {
  const { authFetch } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [commentInputs, setCommentInputs] = useState({});

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      // Assumes GET /posts/ returns an array of posts:
      // { id, title, body, likes_count, liked_by_me, comments: [{id, author, content}] }
      const res = await authFetch('/posts/');
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || data?.message || 'Failed to load posts');
      setPosts(Array.isArray(data) ? data : data?.results || []);
    } catch (err) {
      setError(err.message || 'Unable to load posts');
    } finally {
      setLoading(false);
    }
  };

  const toggleLike = async (postId) => {
    // Optimistic UI update
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, liked_by_me: !p.liked_by_me, likes_count: p.liked_by_me ? p.likes_count - 1 : p.likes_count + 1 }
          : p
      )
    );

    try {
      // Try to POST to like endpoint (backend may toggle on same endpoint)
      const res = await authFetch(`/posts/${postId}/like/`, { method: 'POST' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.detail || data?.message || 'Failed to like post');
      }
    } catch (err) {
      // revert optimistic update on error
      setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, liked_by_me: !p.liked_by_me, likes_count: p.liked_by_me ? p.likes_count - 1 : p.likes_count + 1 } : p)));
      console.error(err);
      setError(err.message || 'Like action failed');
    }
  };

  const submitComment = async (postId) => {
    const content = (commentInputs[postId] || '').trim();
    if (!content) return setError('Comment cannot be empty');
    // optimistic add
    const tempComment = { id: `temp-${Date.now()}`, author: 'You', content };
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, comments: [...(p.comments || []), tempComment] } : p)));
    setCommentInputs((s) => ({ ...s, [postId]: '' }));

    try {
      const res = await authFetch(`/posts/${postId}/comments/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || data?.message || 'Failed to add comment');

      // replace temp comment with server comment if provided
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId ? { ...p, comments: [...(p.comments || []).filter((c) => !String(c.id).startsWith('temp-')), ...(Array.isArray(data) ? data : [data])] } : p
        )
      );
    } catch (err) {
      // remove temp comment on error
      setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, comments: (p.comments || []).filter((c) => !String(c.id).startsWith('temp-')) } : p)));
      setError(err.message || 'Comment failed');
      console.error(err);
    }
  };

  if (loading) return <div className="p-6">Loading posts...</div>;
  if (error) console.error(error);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-semibold mb-4">Blog</h1>
      {error && <div className="mb-4 text-red-600">{error}</div>}
      {posts.length === 0 ? (
        <div className="text-gray-600">No posts found.</div>
      ) : (
        posts.map((post) => (
          <article key={post.id} className="mb-6 border rounded p-4 bg-white shadow-sm">
            <h2 className="text-xl font-bold">{post.title}</h2>
            {post.author && <div className="text-sm text-gray-500">by {post.author}</div>}
            <p className="mt-2 text-gray-800">{post.body || post.content}</p>

            <div className="mt-3 flex items-center gap-4">
              <button
                className={`px-3 py-1 rounded ${post.liked_by_me ? 'bg-red-500 text-white' : 'bg-gray-200'}`}
                onClick={() => toggleLike(post.id)}
              >
                {post.liked_by_me ? 'Unlike' : 'Like'} ({post.likes_count || 0})
              </button>

              <div className="text-sm text-gray-600">{(post.comments || []).length} comments</div>
            </div>

            <div className="mt-4">
              <div className="space-y-2">
                {(post.comments || []).map((c) => (
                  <div key={c.id} className="border-t pt-2">
                    <div className="text-sm font-medium">{c.author || c.username || 'Anonymous'}</div>
                    <div className="text-sm text-gray-800">{c.content}</div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex gap-2">
                <input
                  value={commentInputs[post.id] || ''}
                  onChange={(e) => setCommentInputs((s) => ({ ...s, [post.id]: e.target.value }))}
                  placeholder="Write a comment..."
                  className="flex-1 border p-2 rounded"
                />
                <button onClick={() => submitComment(post.id)} className="bg-blue-600 text-white px-3 rounded">
                  Comment
                </button>
              </div>
            </div>
          </article>
        ))
      )}
    </div>
  );
};

export default BlogPage;
