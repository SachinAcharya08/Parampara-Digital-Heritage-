import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OIP from '../assets/OIP.webp';
import logo from '../assets/logo.png';
import { useAuth } from '../contexts/AuthContext.jsx';

const Signup = () => {
  const navigate = useNavigate();
  const { signup, loading, login } = useAuth();
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    password: '',
    role: 'user', // kept in state but not exposed in UI
    phone_number: '',
  });
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setFieldErrors({});

    // Client-side validation
    const isValid = validateForm(form, setFieldErrors);
    if (!isValid) return;
    const res = await signup(form);
    if (res.success) {
      // Try to auto-login the user
      const auto = await login(form.username, form.password);
      if (auto.success) {
        navigate('/');
      } else {
        setSuccessMsg('Registration successful. Please log in.');
        setTimeout(() => navigate('/login'), 1000);
      }
    } else {
      setError(res.message || 'Registration failed');
    }
  };

  // Validation helper
  const validateForm = (values, setErrors) => {
    const errs = {};
    if (!values.first_name || values.first_name.trim().length < 1) errs.first_name = 'First name is required';
    if (!values.last_name || values.last_name.trim().length < 1) errs.last_name = 'Last name is required';
    if (!values.username || values.username.trim().length < 3) errs.username = 'Username must be at least 3 characters';
    if (!values.email || !/^\S+@\S+\.\S+$/.test(values.email)) errs.email = 'Enter a valid email';
    if (!values.password || values.password.length < 6) errs.password = 'Password must be at least 6 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-soft p-4">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl flex overflow-hidden">

        {/* LEFT: Form */}
        <div className="w-full lg:w-3/5 p-8 flex flex-col justify-center">
          <header className="mb-6 flex items-center space-x-3">
            <img src={logo} alt="Parampara Logo" className="w-10 h-10 rounded-full shadow-sm" />
            <h1 className="text-3xl font-extrabold mb-0 text-primary-base">Create an account</h1>
          </header>

          {error && <div className="text-feature-red mb-4 p-2 bg-feature-red/10 rounded">{error}</div>}
          {successMsg && <div className="text-green-600 mb-4 p-2 bg-green-50 rounded">{successMsg}</div>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <input name="first_name" placeholder="First name" required value={form.first_name} onChange={handleChange} className="border-2 border-gray-200 focus:border-primary-base transition duration-300 rounded-lg p-3 placeholder-gray-400 focus:outline-none" />
                {fieldErrors.first_name && <div className="text-feature-red text-sm mt-1">{fieldErrors.first_name}</div>}
              </div>
              <div>
                <input name="last_name" placeholder="Last name" required value={form.last_name} onChange={handleChange} className="border-2 border-gray-200 focus:border-primary-base transition duration-300 rounded-lg p-3 placeholder-gray-400 focus:outline-none" />
                {fieldErrors.last_name && <div className="text-feature-red text-sm mt-1">{fieldErrors.last_name}</div>}
              </div>
            </div>

            <div>
              <input name="username" placeholder="Username" required value={form.username} onChange={handleChange} className="w-full border-2 border-gray-200 focus:border-primary-base transition duration-300 rounded-lg p-3 placeholder-gray-400 focus:outline-none" />
              {fieldErrors.username && <div className="text-feature-red text-sm mt-1">{fieldErrors.username}</div>}
            </div>

            <div>
              <input name="email" type="email" placeholder="Email" required value={form.email} onChange={handleChange} className="w-full border-2 border-gray-200 focus:border-primary-base transition duration-300 rounded-lg p-3 placeholder-gray-400 focus:outline-none" />
              {fieldErrors.email && <div className="text-feature-red text-sm mt-1">{fieldErrors.email}</div>}
            </div>

            <div className="relative">
              <input name="password" type={showPassword ? 'text' : 'password'} placeholder="Password" required value={form.password} onChange={handleChange} className="w-full border-2 border-gray-200 focus:border-primary-base transition duration-300 rounded-lg p-3 placeholder-gray-400 focus:outline-none" />
              <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-3 top-3 text-sm text-gray-500">{showPassword ? 'Hide' : 'Show'}</button>
              {fieldErrors.password && <div className="text-feature-red text-sm mt-1">{fieldErrors.password}</div>}
            </div>

            <div>
              <input name="phone_number" placeholder="Phone number" value={form.phone_number} onChange={handleChange} className="w-full border-2 border-gray-200 focus:border-primary-base transition duration-300 rounded-lg p-3 placeholder-gray-400 focus:outline-none" />
              {fieldErrors.phone_number && <div className="text-feature-red text-sm mt-1">{fieldErrors.phone_number}</div>}
            </div>

            <button type="submit" disabled={loading} className="mt-3 bg-primary-base text-white py-3 rounded-lg w-full text-md font-semibold transition duration-300 hover:bg-primary-base/90 disabled:bg-gray-400">
              {loading ? 'Signing up...' : 'Sign up'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button type="button" className="text-gray-500"onClick={() => navigate('/login')}>Already have an account? Login</button>
          </div>
        </div>

        {/* RIGHT: Illustration */}
        <div className="hidden lg:block lg:w-2/5 rounded-r-2xl overflow-hidden relative">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${OIP})` }} aria-hidden="true" />
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative z-10 p-6 flex flex-col items-start justify-start h-full text-white">
            <h2 className="text-3xl font-bold">Discover Heritage</h2>
            <p className="mt-2 text-sm opacity-90">Explore curated events, blogs and artisans preserving culture.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
