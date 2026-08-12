import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Droplets, UserPlus, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BLOOD_GROUPS, LOCATIONS } from '../data/mockData';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    blood_group: '',
    location: '',
    last_donation_date: ''
  });

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.email || !form.password || !form.phone || !form.blood_group || !form.location) {
      setError('সব ঘর পূরণ করুন');
      return;
    }
    if (form.password.length < 6) {
      setError('পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে');
      return;
    }
    if (form.phone.length < 10) {
      setError('সঠিক ফোন নম্বর দিন');
      return;
    }

    const result = register({
      name: form.name,
      email: form.email,
      password: form.password,
      phone: form.phone,
      blood_group: form.blood_group,
      location: form.location,
      last_donation_date: form.last_donation_date || null,
      next_donation_date: form.last_donation_date
        ? (() => {
          const d = new Date(form.last_donation_date);
          d.setDate(d.getDate() + 90);
          return d.toISOString().split('T')[0];
        })()
        : null
    });

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error || 'রেজিস্ট্রেশন ব্যর্থ হয়েছে');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 mb-8 font-medium">
          ← হোমে ফিরে যান
        </Link>

        <div className="card p-8 md:p-12">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center bg-primary-100 p-4 rounded-2xl mb-4">
              <Droplets className="w-10 h-10 text-primary-600" />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">রক্তদাতা হিসেবে রেজিস্ট্রেশন</h1>
            <p className="text-gray-600">আপনার তথ্য দিয়ে অ্যাকাউন্ট তৈরি করুন</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-red-700">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">পুরো নাম *</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="যেমন: মো: রহিম আহমেদ"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">ইমেইল *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className="input-field"
                />
              </div>
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">পাসওয়ার্ড *</label>
                <input
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="অন্তত ৬ অক্ষর"
                  className="input-field pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 bottom-2.5 text-gray-400 hover:text-gray-600"
                >
                  {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">ফোন নম্বর *</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="01XXXXXXXXX"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">ব্লাড গ্রুপ *</label>
                <select
                  name="blood_group"
                  value={form.blood_group}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">নির্বাচন করুন</option>
                  {BLOOD_GROUPS.map(bg => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">লোকেশন / শহর *</label>
                <select
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">নির্বাচন করুন</option>
                  {LOCATIONS.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  সর্বশেষ রক্তদানের তারিখ <span className="text-gray-400 font-normal">(ঐচ্ছিক)</span>
                </label>
                <input
                  type="date"
                  name="last_donation_date"
                  value={form.last_donation_date}
                  onChange={handleChange}
                  className="input-field"
                />
                <p className="text-xs text-gray-500 mt-1">
                  দিলে পরবর্তী যোগ্য তারিখ স্বয়ংক্রিয়ভাবে ৯০ দিন পর সেট হবে
                </p>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full py-3 text-base flex items-center justify-center gap-2 mt-6">
              <UserPlus className="w-5 h-5" />
              রেজিস্ট্রেশন করুন
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-gray-600">
              অ্যাকাউন্ট আছে?{' '}
              <Link to="/login" className="text-primary-600 hover:text-primary-700 font-semibold">
                এখানে লগইন করুন
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
