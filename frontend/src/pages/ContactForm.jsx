import React from "react";

const ContactForm = () => {
  return (
    <div className="max-w-2xl mx-auto my-12 p-8 lg:p-10 bg-white/60 rounded-lg shadow-lg backdrop-blur-sm">
      <h2 className="text-4xl font-bold text-center font-montserrat text-dark-forest-green mb-2">
        Get In Touch
      </h2>
      <p className="text-center font-poppins text-dark-forest-green/80 mb-8">
        We'd love to hear from you. Fill out the form below to send us a message.
      </p>

      <form className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-semibold font-poppins text-dark-forest-green"
          >
            Full Name
          </label>
          <input
            type="text"
            id="name"
            className="mt-1 block w-full px-4 py-3 bg-white border border-soft-stone/90 rounded-md shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-rich-temple-gold focus:border-rich-temple-gold transition"
            placeholder="Your Name"
            aria-label="Full Name"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold font-poppins text-dark-forest-green"
          >
            Email Address
          </label>
          <input
            type="email"
            id="email"
            className="mt-1 block w-full px-4 py-3 bg-white border border-soft-stone/90 rounded-md shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-rich-temple-gold focus:border-rich-temple-gold transition"
            placeholder="you@example.com"
            aria-label="Email Address"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-semibold font-poppins text-dark-forest-green"
          >
            Message
          </label>
          <textarea
            id="message"
            rows={5}
            className="mt-1 block w-full px-4 py-3 bg-white border border-soft-stone/90 rounded-md shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-rich-temple-gold focus:border-rich-temple-gold transition"
            placeholder="Your message here..."
            aria-label="Message"
          ></textarea>
        </div>

        <div>
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-bold font-poppins text-dark-forest-green bg-rich-temple-gold hover:bg-vibrant-terracotta focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rich-temple-gold transition-colors duration-300"
          >
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
