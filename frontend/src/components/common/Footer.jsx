import footerImage from '../../assets/footer.png';
import logo from '../../assets/logo.png';

const SocialIcon = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-primary-base hover:text-accent-gold transition-colors duration-300"
  >
    {children}
  </a>
);

const Footer = () => {
  return (
    <footer className="bg-white text-primary-base font-poppins border-t border-gray-200">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section with Logo */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Parampara Logo" className="h-12 w-12 object-contain" />
              <h2 className="font-montserrat text-3xl font-bold text-primary-base">Parampara</h2>
            </div>
            <p className="mt-2 text-sm text-gray-600">
              Preserving Digital Heritage for Future Generations.
            </p>
          </div>

          {/* Explore Section */}
          <div>
            <h3 className="font-montserrat font-bold text-lg text-accent-gold tracking-wider uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a href="/" className="text-gray-600 hover:text-accent-gold transition-colors duration-300">
                  Home
                </a>
              </li>
              <li>
                <a href="/map" className="text-gray-600 hover:text-accent-gold transition-colors duration-300">
                  Map
                </a>
              </li>
              <li>
                <a href="/events" className="text-gray-600 hover:text-accent-gold transition-colors duration-300">
                  Events
                </a>
              </li>
              <li>
                <a href="/blog" className="text-gray-600 hover:text-accent-gold transition-colors duration-300">
                  Blog
                </a>
              </li>
              <li>
                <a href="/marketplace" className="text-gray-600 hover:text-accent-gold transition-colors duration-300">
                  Marketplace
                </a>
              </li>
            </ul>
          </div>

          {/* Get Involved Section */}
          <div>
            <h3 className="font-montserrat font-bold text-lg text-accent-gold tracking-wider uppercase">
              Get Involved
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a href="#about" className="text-gray-600 hover:text-accent-gold transition-colors duration-300">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contribute" className="text-gray-600 hover:text-accent-gold transition-colors duration-300">
                  Contribute
                </a>
              </li>
              <li>
                <a href="#partnerships" className="text-gray-600 hover:text-accent-gold transition-colors duration-300">
                  Partnerships
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-600 hover:text-accent-gold transition-colors duration-300">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media Section */}
          <div>
            <h3 className="font-montserrat font-bold text-lg text-accent-gold tracking-wider uppercase">
              Follow Us
            </h3>
            <div className="flex mt-4 space-x-4">
              {/* Twitter */}
              <SocialIcon href="#">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </SocialIcon>

              {/* Instagram */}
              <SocialIcon href="#">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 012.796 2.796c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-2.796 2.796c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-2.796-2.796c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 012.796-2.796c.636-.247 1.363.416 2.427.465C9.53 2.013 9.884 2 12.315 2zM12 7a5 5 0 100 10 5 5 0 000-10zm0-2a7 7 0 110 14 7 7 0 010-14zm4.5-1.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"
                    clipRule="evenodd"
                  />
                </svg>
              </SocialIcon>

              {/* Facebook */}
              <SocialIcon href="#">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                    clipRule="evenodd"
                  />
                </svg>
              </SocialIcon>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 pt-4 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-600 py-2">
            &copy; {new Date().getFullYear()} Parampara Digital Heritage Foundation. All Rights Reserved.
          </p>
        </div>
      </div>
      
      {/* Full Width Footer Image */}
      <div className="w-full">
        <img 
          src={footerImage} 
          alt="Footer" 
          className="w-full h-auto object-cover"
        />
      </div>
    </footer>
  );
};

export default Footer;
