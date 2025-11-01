// src/pages/ProfilePage.jsx

import { Activity, Edit, Map, ShoppingBag, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import Footer from '../components/common/Footer';
import Navbar from '../components/common/Navbar';
import { useAuth } from '../contexts/AuthContext';

const emptyProfile = {
  name: '',
  username: '',
  bio: '',
  joinDate: '',
  contributionCount: 0,
  eventCount: 0,
  marketplaceCount: 0,
};

const ProfilePage = () => {
  const { authFetch, user: authUser } = useAuth();
  const [profile, setProfile] = useState(emptyProfile);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('contributions');
  const [message, setMessage] = useState(null);

  useEffect(() => {
    // Load profile on mount
    const load = async () => {
      setLoading(true);
      setMessage(null);
      const endpoints = ['/users/me/', '/auth/me/', '/profile/'];
      let fetched = null;
      for (const ep of endpoints) {
        try {
          const res = await authFetch(ep);
          if (!res.ok) continue;
          const data = await res.json();
          // Try common shapes
          const p = data?.user || data?.data || data;
          if (p) {
            fetched = {
              name: p.name || p.full_name || p.username || authUser?.name || '',
              username: p.username || p.handle || authUser?.username || '',
              bio: p.bio || p.about || '',
              joinDate: p.joined || p.joinDate || '',
              contributionCount: p.contributions_count || 0,
              eventCount: p.events_count || 0,
              marketplaceCount: p.marketplace_count || 0,
            };
            break;
          }
        } catch (err) {
          // continue to next endpoint
          // eslint-disable-next-line no-console
          console.debug('profile fetch error for', ep, err);
        }
      }
      if (fetched) setProfile((s) => ({ ...s, ...fetched }));
      setLoading(false);
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startEdit = () => {
    setEditing(true);
    setMessage(null);
  };

  const cancelEdit = () => {
    setEditing(false);
    setMessage(null);
  };

  const saveProfile = async () => {
    setLoading(true);
    setMessage(null);
    const patchBody = {
      name: profile.name,
      username: profile.username,
      bio: profile.bio,
    };
    const endpoints = ['/users/me/', '/auth/me/', '/profile/'];
    let success = false;
    for (const ep of endpoints) {
      try {
        const res = await authFetch(ep, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(patchBody),
        });
        if (!res.ok) continue;
        const data = await res.json();
        const p = data?.user || data?.data || data || patchBody;
        // Persist to localStorage so other parts of the app can pick it up on reload
        try {
          localStorage.setItem('user', JSON.stringify(p));
        } catch (e) {
          // ignore storage errors
        }
        setProfile((s) => ({ ...s, ...p }));
        setMessage({ type: 'success', text: 'Profile updated successfully' });
        success = true;
        setEditing(false);
        break;
      } catch (err) {
        // try next endpoint
        // eslint-disable-next-line no-console
        console.debug('profile patch error for', ep, err);
      }
    }
    if (!success) {
      setMessage({ type: 'error', text: 'Failed to update profile. Try again later.' });
    }
    setLoading(false);
  };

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
              {!loading ? (
                <>
                  <h1 className="text-3xl font-serif font-bold text-primary-base">
                    {profile.name || authUser?.name || 'Unnamed User'}
                  </h1>
                  <p className="text-accent-terracotta font-medium mt-1">
                    {profile.username || authUser?.username || ''}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">{profile.joinDate}</p>
                  <p className="mt-4 text-primary-base/90 italic max-w-2xl">
                    "{profile.bio || ''}"
                  </p>
                </>
              ) : (
                <p>Loading profile...</p>
              )}
            </div>

            {/* Edit Profile Button */}
            <div className="ml-4">
              <button onClick={startEdit} className="flex items-center space-x-2 mt-4 md:mt-0 px-4 py-2 bg-primary-base text-neutral-soft rounded-full hover:bg-primary-base/80 transition">
                <Edit className="w-4 h-4" />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>
        </div>

        {/* User Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-5 rounded-xl shadow-md flex items-center space-x-4 border-l-4 border-feature-red">
            <Activity className="w-6 h-6 text-feature-red" />
            <div>
              <p className="text-2xl font-bold text-primary-base">{profile.contributionCount}</p>
              <p className="text-gray-500">Contributions</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-md flex items-center space-x-4 border-l-4 border-accent-terracotta">
            <Map className="w-6 h-6 text-accent-terracotta" />
            <div>
              <p className="text-2xl font-bold text-primary-base">{profile.eventCount}</p>
              <p className="text-gray-500">Events Attended</p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-md flex items-center space-x-4 border-l-4 border-accent-gold">
            <ShoppingBag className="w-6 h-6 text-accent-gold" />
            <div>
              <p className="text-2xl font-bold text-primary-base">{profile.marketplaceCount}</p>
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

        {/* Edit Modal (simple inline) */}
        {editing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white w-full max-w-2xl p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold mb-4">Edit Profile</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Name</label>
                  <input value={profile.name} onChange={(e) => setProfile(p => ({ ...p, name: e.target.value }))} className="mt-1 block w-full border rounded-md p-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Username</label>
                  <input value={profile.username} onChange={(e) => setProfile(p => ({ ...p, username: e.target.value }))} className="mt-1 block w-full border rounded-md p-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Bio</label>
                  <textarea value={profile.bio} onChange={(e) => setProfile(p => ({ ...p, bio: e.target.value }))} className="mt-1 block w-full border rounded-md p-2" rows={4} />
                </div>
              </div>
              <div className="mt-4 flex justify-end space-x-2">
                <button onClick={cancelEdit} className="px-4 py-2 border rounded">Cancel</button>
                <button onClick={saveProfile} disabled={loading} className="px-4 py-2 bg-primary-base text-white rounded">{loading ? 'Saving...' : 'Save'}</button>
              </div>
              {message && (
                <p className={`mt-3 ${message.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>{message.text}</p>
              )}
            </div>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
};

export default ProfilePage;