import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

const Signup = () => {
  const navigate = useNavigate();
  const { signup, loading } = useAuth();
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    password: '',
    role: 'user',
    phone_number: '',
  });
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const handleChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    const res = await signup(form);
    if (res.success) {
      setSuccessMsg('Registration successful. You can now log in.');
      // Redirect to login after a short delay
      setTimeout(() => navigate('/login'), 1000);
    } else {
      setError(res.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-soft">
      <div className="w-full max-w-lg bg-white rounded p-6 shadow">
        <h2 className="text-2xl font-semibold mb-4">Create an account</h2>
        {error && <div className="text-red-600 mb-3">{error}</div>}
        {successMsg && <div className="text-green-600 mb-3">{successMsg}</div>}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3">
          <div className="grid grid-cols-2 gap-3">
            <input name="first_name" placeholder="First name" required value={form.first_name} onChange={handleChange} className="border p-2 rounded" />
            <input name="last_name" placeholder="Last name" required value={form.last_name} onChange={handleChange} className="border p-2 rounded" />
          </div>

          <input name="username" placeholder="Username" required value={form.username} onChange={handleChange} className="border p-2 rounded" />

          <input name="email" type="email" placeholder="Email" required value={form.email} onChange={handleChange} className="border p-2 rounded" />

          <input name="password" type="password" placeholder="Password" required value={form.password} onChange={handleChange} className="border p-2 rounded" />

          <input name="phone_number" placeholder="Phone number" value={form.phone_number} onChange={handleChange} className="border p-2 rounded" />

          <label className="text-sm">
            Role
            <select name="role" value={form.role} onChange={handleChange} className="ml-2 border p-1 rounded">
              <option value="user">user</option>
              <option value="admin">admin</option>
              <option value="superadmin">superadmin</option>
            </select>
          </label>

          <button type="submit" disabled={loading} className="mt-3 bg-green-600 text-white py-2 rounded">
            {loading ? 'Signing up...' : 'Sign up'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button type="button" className="text-sm text-blue-600" onClick={() => navigate('/login')}>
            Already have an account? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Signup;
