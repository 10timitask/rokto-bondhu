import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Droplets, LogIn, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.email || !form.password) {
      setError('ইমেইল ও পাসওয়ার্ড দিন');
      return;
    }

    const result = login(form.email, form.password);
    if (result.success) {
      if (result.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } else {
      setError(result.error || 'লগইন ব্যর্থ');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-white py-12 px-4 flex items-center">
      <div className="max-w-md mx-auto w-full">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 mb-8 font-medium">
          ← হোমে ফিরে যান
        </Link>

        <div className="card p-8 md:p-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center bg-primary-100 p-4 rounded-2xl mb-4">
              <Droplets className="w-10 h-10 text-primary-600" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">লগইন করুন</h1>
            <p className="text-gray-600">আপনার অ্যাকাউন্টে প্রবেশ করুন</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-red-700">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">ইমেইল</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@email.com"
                className="input-field"
                autoComplete="email"
              />
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">পাসওয়ার্ড</label>
              <input
                type={showPass ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="আপনার পাসওয়ার্ড"
                className="input-field pr-12"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 bottom-2.5 text-gray-400 hover:text-gray-600"
              >
                {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <button type="submit" className="btn-primary w-full py-3 text-base flex items-center justify-center gap-2 mt-6">
              <LogIn className="w-5 h-5" />
              লগইন
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800 mb-4">
              <div className="font-semibold mb-1">ডেমো অ্যাকাউন্ট:</div>
              <div>অ্যাডমিন: admin@roktobondhu.com / admin123</div>
              <div>ডোনার: rahim@example.com / password123</div>
            </div>
            <p className="text-center text-gray-600">
              অ্যাকাউন্ট নেই?{' '}
              <Link to="/register" className="text-primary-600 hover:text-primary-700 font-semibold">
                রেজিস্ট্রেশন করুন
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
