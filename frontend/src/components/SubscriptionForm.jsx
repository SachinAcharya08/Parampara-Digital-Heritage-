import React from 'react';

const SubscriptionForm = () => {
  return (
    <div className="my-24 bg-white rounded-lg shadow-xl p-8 md:p-16 text-center">
      <h2 className="text-4xl md:text-5xl font-bold text-[#933636] mb-4">Stay Connected</h2>
      <p className="text-[#4A5A3C] text-lg max-w-2xl mx-auto mb-8">
        Subscribe to our newsletter to receive the latest stories on digital preservation and cultural heritage directly in your inbox.
      </p>
      <form className="max-w-xl mx-auto flex flex-col sm:flex-row gap-4">
        <input 
          type="email" 
          placeholder="Enter your email address" 
          className="flex-grow w-full px-4 py-3 text-[#4A5A3C] bg-[#F5F0E8] border-2 border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-[#C99A45] focus:border-transparent transition"
          required
        />
        <button 
          type="submit" 
          className="bg-[#C99A45] text-white font-bold px-8 py-3 rounded-md hover:bg-[#b5893d] transition-all duration-300 transform hover:scale-105"
        >
          Subscribe Now
        </button>
      </form>
    </div>
  );
};

export default SubscriptionForm;
