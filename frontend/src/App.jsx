import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import BlogPostCard from './components/BlogPostCard.jsx';
import Chatbot from './components/Chatbot.jsx';
import Footer from './components/common/Footer.jsx';
import CreateArea from './components/CreateArea.jsx';
import AllProvince from './pages/AllProvince.jsx';
import BlogPage from './pages/BlogPage.jsx';
import HeritageDetails from './pages/HeritageDetails.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import Signup from './pages/Signup.jsx';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';

// Component imports

import Marketplace from './pages/Marketplace.jsx';
import MarketplaceProduct from './pages/MarketplaceProduct.jsx';
import EventDetails from './pages/EventDetails.jsx';


// Data

// 404 Component
const NotFound = () => (
  <div className="flex items-center justify-center h-screen bg-neutral-soft">
    <h1 className="text-4xl text-feature-red font-serif">404 | Page Not Found</h1>
  </div>
);

const BlogFeed = () => {
  const [posts, setPosts] = useState(mockPosts);

  const handleAddPost = (postData) => {
    const newPost = {
      id: Date.now(),
      author: 'Sachin',
      authorAvatar: 'https://picsum.photos/id/1/100/100',
      date: 'Just now',
      category: 'Community',
      title: 'A New Contribution!',
      caption: postData.caption,
      imageUrl: postData.imageUrl || `https://picsum.photos/seed/${Date.now()}/800/600`,
      likes: 0,
      comments: 0,
    };

    setPosts(prevPosts => [newPost, ...prevPosts]);
  };

  return (
    <main className="max-w-2xl mx-auto py-8 px-4">
      <CreateArea onAddPost={handleAddPost} />
      <div className="space-y-8">
        {posts.map((post) => (
          <BlogPostCard key={post.id} post={post} />
        ))}
      </div>
    </main>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-brand-background text-brand-primary">
       

        <Routes>
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/marketplace/product/:id" element={<MarketplaceProduct />} />
        <Route path="/all-province" element={<AllProvince />} />

        <Route path="/heritage/:id" element={<HeritageDetails />} />
         <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:id" element={<EventDetails />} /> 

          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
        <Chatbot />
      </div>
    </BrowserRouter>
  );
};

export default App;
