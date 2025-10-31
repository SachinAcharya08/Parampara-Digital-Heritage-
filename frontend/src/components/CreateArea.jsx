// src/components/CreateArea.jsx

import React, { useState } from 'react';

// --- Helper Icon Component ---
const PhotoIcon = () => (
  <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
  </svg>
);

const CreateArea = ({ onAddPost }) => {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [caption, setCaption] = useState('');
  const [imageFile, setImageFile] = useState(null); // no type
  const userAvatar = 'https://picsum.photos/id/1/100/100';

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!caption.trim()) return;

    onAddPost({ caption, imageFile });

    setIsFormVisible(false);
    setCaption('');
    setImageFile(null);
  };

  return (
    <>
      {/* The main visible component */}
      <div className="bg-white rounded-lg shadow-lg mb-8 p-4">
        <div className="flex items-center gap-3">
          <img src={userAvatar} alt="Your avatar" className="w-10 h-10 rounded-full" />
          <button
            onClick={() => setIsFormVisible(true)}
            className="flex-grow bg-gray-100 hover:bg-gray-200 text-left text-gray-500 px-4 py-2 rounded-full transition-colors"
          >
            What's on your mind, Sachin?
          </button>
          <button 
            onClick={() => setIsFormVisible(true)}
            className="flex items-center gap-2 pl-2"
          >
            <PhotoIcon />
            <span className="font-semibold text-gray-600 hidden sm:block">Photo</span>
          </button>
        </div>
      </div>

      {/* The Create Post Form (Modal) */}
      {isFormVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg relative">
            <div className="text-center mb-4">
              <h2 className="text-2xl font-bold text-brand-primary">Create Post</h2>
              <button
                onClick={() => setIsFormVisible(false)}
                className="absolute top-3 right-3 p-1 rounded-full bg-gray-200 hover:bg-gray-300"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <textarea
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="What's on your mind, Sachin?"
                  className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold"
                  required
                />

                <input 
                  type="file" 
                  onChange={handleFileChange}
                  accept="image/*"
                  className="w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-brand-gold file:text-white
                    hover:file:bg-brand-gold-dark"
                />
              </div>
              <button type="submit" disabled={!caption.trim()} className="w-full mt-6 bg-brand-gold text-white font-bold py-3 rounded-lg hover:bg-brand-gold-dark transition-colors disabled:bg-gray-300">
                Post
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default CreateArea;
