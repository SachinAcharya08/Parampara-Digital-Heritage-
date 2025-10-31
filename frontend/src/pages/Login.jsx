import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OIP from '../assets/OIP.webp';
import logo from '../assets/logo.png';
import { useAuth } from '../contexts/AuthContext.jsx';
// Placeholder for social icons (using a common structure)
const SocialIcon = ({ type, icon }) => (
    <button
        type="button"
        aria-label={`Login with ${type}`}
        className="w-12 h-12 border border-gray-300 rounded-full flex items-center justify-center transition hover:bg-neutral-soft"
    >
        {/* Replace this placeholder with an actual icon component (e.g., from react-icons) */}
        <span className="text-xl">{icon}</span> 
    </button>
);

const Login = () => {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    // client-side validation
    if (!username || username.trim().length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    try {
      const res = await login(username.trim(), password);

      if (res.success) {
        // Redirect to home page after successful login
        navigate('/');
      } else {
        // Using feature-red for error messages
        setError(res.message || 'Invalid credentials');
      }
    } catch (err) {
      // Using feature-red for error messages
      setError('An unexpected error occurred');
      console.error(err);
    }
  };

  return (
    // Main container - full screen, uses neutral-soft background color
    <div className="min-h-screen flex items-center justify-center bg-neutral-soft p-4"> 
      
      {/* Login Card Container - uses a two-column layout for the desktop view */}
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl flex overflow-hidden">
        
  {/* LEFT COLUMN: Login Form */}
  <div className="w-full lg:w-3/5 p-12 flex flex-col justify-center">
            
          {/* Header Section */}
          <header className="mb-8 flex items-center space-x-4">
            <img src={logo} alt="Parampara Logo" className="w-12 h-12 rounded-full shadow-sm" />
            <h1 className="text-4xl font-extrabold mb-2 text-primary-base">
              Welcome back!
            </h1>
          </header>
          
          {error && <div className="text-feature-red mb-4 p-2 bg-feature-red/10 rounded">{error}</div>}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Username Field */}
            <div>
              {/* <span className="text-sm font-medium text-gray-700">Username</span> Remove this since it's not in the image */}
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                // Styling to match the image: large, rounded, subtle border
                className="w-full border-2 border-gray-200 focus:border-primary-base transition duration-300 rounded-xl p-4 placeholder-gray-400 focus:outline-none"
                placeholder="Username" 
              />
            </div>

            {/* Password Field */}
            <div className="relative">
              {/* <span className="text-sm font-medium text-gray-700">Password</span> Remove this since it's not in the image */}
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                // Styling to match the image: large, rounded, subtle border
                className="w-full border-2 border-gray-200 focus:border-primary-base transition duration-300 rounded-xl p-4 placeholder-gray-400 focus:outline-none"
                placeholder="Password"
              />
              {/* Forgot Password Link */}
              <a href="#" className="absolute right-0 -bottom-6 text-xs text-gray-500 hover:text-primary-base transition">
                Forgot Password?
              </a>
            </div>
            
            {/* Spacer before login button */}
            <div className="pt-6"> 
                {/* Login Button */}
                <button
                    type="submit"
                    disabled={loading}
                    // Styling to match the image: full black background, very rounded
                    className="w-full bg-primary-base text-white py-4 rounded-xl font-semibold text-lg transition duration-300 hover:bg-primary-base/90 disabled:bg-gray-400"
                >
                    {loading ? 'Logging in...' : 'Login'}
                </button>
            </div>
            
            {/* OR Divider */}
            <div className="flex items-center my-6">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="mx-4 text-sm text-gray-500">or continue with</span>
                <div className="flex-grow border-t border-gray-300"></div>
            </div>

            {/* Social Logins */}
            <div className="flex justify-center space-x-6">
                <SocialIcon type="Google" icon="G" />
                <SocialIcon type="Facebook" icon="f" />
            </div>
          </form>

          {/* Register Link */}
          <div className="mt-12 text-center text-sm">
            <span className="text-gray-500">Not a member?</span>
            <button
              type="button"
              className="font-semibold text-primary-base ml-1 hover:underline"
              onClick={() => navigate('/signup')}
            >
              Register now
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Illustration/Promo Panel (Visible on large screens) */}
  <div className="hidden lg:block lg:w-2/5 rounded-r-2xl overflow-hidden relative">
          {/* Background image container */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${OIP})` }}
            aria-hidden="true"
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/30" />

          {/* Logo on top */}
          <div className="relative z-10 p-6 flex flex-col items-start justify-start h-full">
           
            <div className="text-white max-w-xs">
              <h2 className="text-3xl font-bold">Discover Heritage</h2>
              <p className="mt-2 text-sm opacity-90">Explore curated events, blogs and artisans preserving culture.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;