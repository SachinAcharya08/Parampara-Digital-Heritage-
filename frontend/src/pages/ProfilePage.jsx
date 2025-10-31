// src/pages/ProfilePage.jsx

import { Activity, Edit, Map, ShoppingBag, User } from 'lucide-react';
import { useState } from 'react';
import Footer from '../components/common/Footer';
import Navbar from '../components/common/Navbar';

// --- Placeholder Data ---
const userData = {
  name: "Priya Sharma",
  username: "@priya_heritage",
  bio: "Curator of ancient stories and digital preservation enthusiast. Dedicated to tracing the roots of Indian heritage.",
  joinDate: "Joined: July 2023",
  contributionCount: 14,
  eventCount: 6,
  marketplaceCount: 3,
};

const ProfilePage = () => {
  // State to manage which tab is currently active
  const [activeTab, setActiveTab] = useState('contributions');

  // --- Placeholder Content Components ---
  const ContributionsContent = () => (
    <div className="p-6 bg-white rounded-lg border-t-4 border-feature-red/50 shadow-md">
      <h3 className="text-xl font-semibold text-primary-base mb-4">Site Contributions</h3>
      <ul className="list-disc list-inside space-y-2 text-primary-base/80">
        <li>Added historical context for "Hawa Mahal" (Approved)</li>
        <li>Uploaded 5 new images for "Qutub Minar" (Pending Review)</li>
        <li>Submitted new heritage site: "Local Stepwell" (Approved)</li>
      </ul>
    </div>
  );

  const EventsContent = () => (
    <div className="p-6 bg-white rounded-lg border-t-4 border-accent-terracotta/50 shadow-md">
      <h3 className="text-xl font-semibold text-primary-base mb-4">Attended Events</h3>
      <ul className="list-disc list-inside space-y-2 text-primary-base/80">
        <li>Ancient Pottery Workshop - Oct 2024</li>
        <li>Local Folk Dance Festival - Nov 2023</li>
        <li>Heritage Site Clean-up - Dec 2023</li>
      </ul>
    </div>
  );

  const MarketplaceContent = () => (
    <div className="p-6 bg-white rounded-lg border-t-4 border-accent-gold/50 shadow-md">
      <h3 className="text-xl font-semibold text-primary-base mb-4">Listed Items</h3>
      <ul className="list-disc list-inside space-y-2 text-primary-base/80">
        <li>Hand-woven Silk Scarf (Active)</li>
        <li>Terracotta Ganesha Idol (Sold)</li>
      </ul>
    </div>
  );
  // ----------------------------------------

  // Function to render the correct content based on the active tab
  const renderContent = () => {
    switch (activeTab) {
      case 'contributions':
        return <ContributionsContent />;
      case 'events':
        return <EventsContent />;
      case 'marketplace':
        return <MarketplaceContent />;
      default:
        return <ContributionsContent />;
    }
  };

  const tabClass = (tabName) => 
    `py-3 px-6 font-medium border-b-2 transition duration-200 
     ${activeTab === tabName 
        ? 'border-feature-red text-feature-red font-bold' 
        : 'border-transparent text-primary-base/70 hover:border-accent-gold hover:text-primary-base'
     }`;

  return (
    <div className="bg-neutral-soft min-h-screen">
      <Navbar />
      
      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header Section */}
        <div className="bg-white p-8 rounded-xl shadow-2xl mb-8 border-t-8 border-accent-gold">
          <div className="flex flex-col md:flex-row items-start md:items-center">
            
            {/* Profile Picture */}
            <div className="relative w-28 h-28 flex-shrink-0 mb-4 md:mb-0 md:mr-6">
              <div className="w-full h-full rounded-full bg-primary-base/10 flex items-center justify-center border-4 border-accent-gold/70">
                <User className="w-12 h-12 text-primary-base/50" />
              </div>
              <button 
                className="absolute bottom-0 right-0 p-2 bg-feature-red text-white rounded-full hover:bg-feature-red/80 transition shadow-lg"
                aria-label="Edit Profile Picture"
              >
                <Edit className="w-4 h-4" />
              </button>
            </div>
            
            {/* User Details */}
            <div className="flex-grow">
              <h1 className="text-3xl font-serif font-bold text-primary-base">
                {userData.name}
              </h1>
              <p className="text-accent-terracotta font-medium mt-1">
                {userData.username}
              </p>
              <p className="text-sm text-gray-500 mt-2">{userData.joinDate}</p>
              <p className="mt-4 text-primary-base/90 italic max-w-2xl">
                "{userData.bio}"
              </p>
            </div>
            
            {/* Edit Profile Button */}
            <button className="flex items-center space-x-2 mt-4 md:mt-0 px-4 py-2 bg-primary-base text-neutral-soft rounded-full hover:bg-primary-base/80 transition">
              <Edit className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>

        {/* User Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-5 rounded-xl shadow-md flex items-center space-x-4 border-l-4 border-feature-red">
            <Activity className="w-6 h-6 text-feature-red" />
            <div>
              <p className="text-2xl font-bold text-primary-base">{userData.contributionCount}</p>
              <p className="text-gray-500">Contributions</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-md flex items-center space-x-4 border-l-4 border-accent-terracotta">
            <Map className="w-6 h-6 text-accent-terracotta" />
            <div>
              <p className="text-2xl font-bold text-primary-base">{userData.eventCount}</p>
              <p className="text-gray-500">Events Attended</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-md flex items-center space-x-4 border-l-4 border-accent-gold">
            <ShoppingBag className="w-6 h-6 text-accent-gold" />
            <div>
              <p className="text-2xl font-bold text-primary-base">{userData.marketplaceCount}</p>
              <p className="text-gray-500">Items Listed</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation and Content Section */}
        <div className="mb-8">
          <div className="flex border-b border-gray-200">
            <button 
              className={tabClass('contributions')} 
              onClick={() => setActiveTab('contributions')}
            >
              Contributions
            </button>
            <button 
              className={tabClass('events')} 
              onClick={() => setActiveTab('events')}
            >
              Events
            </button>
            <button 
              className={tabClass('marketplace')} 
              onClick={() => setActiveTab('marketplace')}
            >
              Marketplace
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {renderContent()}

      </main>

      <Footer />
    </div>
  );
};

export default ProfilePage;