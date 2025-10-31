import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#4A5A3C] text-[#F5F0E8]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h3 className="font-devanagari text-3xl font-bold tracking-wide mb-2">परम्परा</h3>
          <p className="text-sm text-stone-300">A digital space for our heritage.</p>
        </div>
        <div className="mt-8 pt-8 border-t border-green-800 text-center text-sm text-stone-400">
          <p>&copy; {new Date().getFullYear()} परम्परा. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
