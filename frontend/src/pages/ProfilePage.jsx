// src/pages/ProfilePage.jsx

import { PlusCircle, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/common/Footer';
import Navbar from '../components/common/Navbar';
import { useAuth } from '../contexts/AuthContext';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://192.168.31.28:8000';

const ProfilePage = () => {
  const { authFetch, user: authUser } = useAuth();
  const navigate = useNavigate();
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Helper to get author name from post
  const getAuthorName = (post) => {
    if (post.author_username) return post.author_username;
    if (post.author_name) return post.author_name;
    if (post.author) return post.author;
    if (post.user?.username) return post.user.username;
    if (post.user?.email) return post.user.email.split('@')[0];
    if (authUser?.username) return authUser.username;
    if (authUser?.email) return authUser.email.split('@')[0];
    return 'Anonymous';
  };

  useEffect(() => {
    loadUserPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadUserPosts = async () => {
    setLoading(true);
    try {
      const res = await authFetch(`${API_BASE}/blogs/posts/`);
      if (!res.ok) throw new Error('Failed to fetch posts');
      const data = await res.json();
      const posts = data?.results || data?.data || data || [];
      
      // Filter posts by current user
      const currentUserEmail = authUser?.email;
      const currentUsername = authUser?.username;
      
      const myPosts = posts.filter(post => {
        const postEmail = post.author_email || post.user?.email || post.author;
        const postUsername = post.author_username || post.user?.username;
        return postEmail === currentUserEmail || postUsername === currentUsername;
      });
      
      setUserPosts(myPosts);
      console.log('📝 User posts loaded:', myPosts.length);
    } catch (error) {
      console.error('Error loading user posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = () => {
    navigate('/blogs');
  };

  return (
    <div className="bg-neutral-soft min-h-screen">
      <Navbar />

      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">

        {/* Profile Header Section */}
        <div className="bg-white p-8 rounded-xl shadow-2xl mb-8 border-t-8 border-accent-gold">
          <div className="flex flex-col md:flex-row items-center justify-between">

            {/* User Info */}
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 rounded-full bg-primary-base/10 flex items-center justify-center border-4 border-accent-gold/70">
                <User className="w-12 h-12 text-primary-base/50" />
              </div>
              
              <div>
                <h1 className="text-3xl font-serif font-bold text-primary-base">
                  {authUser?.username || authUser?.name || 'User'}
                </h1>
                <p className="text-accent-terracotta font-medium mt-1">
                  @{authUser?.username || authUser?.email?.split('@')[0] || 'user'}
                </p>
              </div>
            </div>

            {/* Create Post Button */}
            <button 
              onClick={handleCreatePost}
              className="flex items-center space-x-2 mt-6 md:mt-0 px-6 py-3 bg-feature-red text-white rounded-full hover:bg-feature-red/90 transition shadow-lg"
            >
              <PlusCircle className="w-5 h-5" />
              <span className="font-semibold">Create Post</span>
            </button>
          </div>
        </div>

        {/* User's Blog Posts Section */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-serif font-bold text-primary-base mb-6 border-b-2 border-accent-gold pb-3">
            My Blog Posts
          </h2>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-feature-red"></div>
              <p className="mt-4 text-primary-base/70">Loading your posts...</p>
            </div>
          ) : userPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-primary-base/70 text-lg mb-4">You haven't posted any blogs yet.</p>
              <button 
                onClick={handleCreatePost}
                className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-base text-white rounded-full hover:bg-primary-base/90 transition"
              >
                <PlusCircle className="w-5 h-5" />
                <span>Create Your First Post</span>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {userPosts.map((post) => (
                <article 
                  key={post.id} 
                  className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow bg-gradient-to-br from-white to-neutral-soft/30"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-grow">
                      {/* Post Header */}
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-primary-base/10 flex items-center justify-center">
                          <User className="w-5 h-5 text-primary-base/50" />
                        </div>
                        <div>
                          <p className="font-semibold text-primary-base">
                            {getAuthorName(post)}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(post.created_at || post.date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>

                      {/* Post Title */}
                      <h3 className="text-xl font-bold text-primary-base mb-2 hover:text-feature-red transition cursor-pointer">
                        {post.title}
                      </h3>

                      {/* Post Content Preview */}
                      <p className="text-primary-base/80 leading-relaxed line-clamp-3">
                        {post.body || post.content || 'No content available'}
                      </p>

                      {/* Category Badge */}
                      {post.category_name && (
                        <div className="mt-3">
                          <span className="inline-block bg-accent-gold/20 text-accent-gold px-3 py-1 rounded-full text-xs font-semibold">
                            {post.category_name}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Post Thumbnail */}
                    {post.thumbnail && (
                      <div className="ml-4 flex-shrink-0">
                        <img
                          src={post.thumbnail.startsWith('http') ? post.thumbnail : `${API_BASE}${post.thumbnail}`}
                          alt={post.title}
                          className="w-32 h-32 object-cover rounded-lg shadow-md"
                          crossOrigin="anonymous"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default ProfilePage;