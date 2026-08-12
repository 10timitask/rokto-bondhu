import { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Droplets,
  Calendar,
  MapPin,
  Phone,
  Save,
  User,
  CheckCircle2,
  Clock,
  Edit3,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BLOOD_GROUPS, LOCATIONS, calculateNextDonationDate, isEligibleToDonate } from '../data/mockData';

const Dashboard = () => {
  const { currentUser, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    location: '',
    blood_group: '',
    last_donation_date: '',
    next_donation_date: '',
    available: true
  });

  useEffect(() => {
    if (currentUser) {
      setForm({
        name: currentUser.name || '',
        phone: currentUser.phone || '',
        location: currentUser.location || '',
        blood_group: currentUser.blood_group || '',
        last_donation_date: currentUser.last_donation_date || '',
        next_donation_date: currentUser.next_donation_date || '',
        available: currentUser.available ?? true
      });
    }
  }, [currentUser]);

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  if (currentUser.role === 'admin') {
    return <Navigate to="/admin" replace />;
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    setForm(prev => {
      if (name === 'last_donation_date') {
        const next = val ? calculateNextDonationDate(val) : '';
        return { ...prev, last_donation_date: val, next_donation_date: next };
      }
      return { ...prev, [name]: val };
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    const result = updateProfile(currentUser.id, form);
    if (result.success) {
      setSuccess('আপনার প্রোফাইল সফলভাবে আপডেট হয়েছে!');
      setEditing(false);
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  const eligible = isEligibleToDonate(form.next_donation_date);
  const statusOk = eligible && form.available;

  const formatDate = (d) => {
    if (!d) return 'দেওয়া নেই';
    return new Date(d).toLocaleDateString('bn-BD', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-2">
              <Droplets className="w-8 h-8 text-primary-600" />
              ড্যাশবোর্ড
            </h1>
            <p className="text-gray-600 mt-1">আপনার প্রোফাইল তথ্য দেখুন ও আপডেট করুন</p>
          </div>
          {!editing ? (
            <button
              onClick={() => { setEditing(true); setSuccess(''); }}
              className="btn-secondary inline-flex items-center gap-2"
            >
              <Edit3 className="w-4 h-4" />
              এডিট করুন
            </button>
          ) : (
            <button
              onClick={() => setEditing(false)}
              className="text-gray-600 hover:text-gray-800 font-medium"
            >
              বাতিল করুন
            </button>
          )}
        </div>

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3 text-green-700">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>{success}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Overview Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="card overflow-hidden">
              <div className="bg-gradient-to-br from-primary-600 to-primary-700 px-6 pt-8 pb-16 relative">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 right-4 w-32 h-32 bg-white rounded-full blur-2xl" />
                </div>
              </div>
              <div className="px-6 pb-6 -mt-12 relative">
                <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg bg-white flex items-center justify-center text-3xl font-bold text-primary-600">
                  {form.name.charAt(0)}
                </div>
                <h2 className="text-2xl font-extrabold text-gray-900 mt-4">{form.name}</h2>
                <div className="flex items-center gap-2 mt-1 text-gray-600">
                  <ShieldCheck className="w-4 h-4 text-primary-500" />
                  <span className="capitalize">{currentUser.role}</span>
                </div>
              </div>

              <div className="px-6 pb-6 space-y-3 border-t border-gray-100 pt-5">
                <div className="flex items-center gap-3 text-sm">
                  <span className="badge-blood">{form.blood_group}</span>
                  {statusOk ? (
                    <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-green-50 text-green-700 border border-green-200 font-medium">
                      <CheckCircle2 className="w-3 h-3" />
                      প্রস্তুত
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-medium">
                      <Clock className="w-3 h-3" />
                      অনুপলব্ধ
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>{form.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>{form.phone}</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="card p-5 bg-gradient-to-br from-blue-50 to-white">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
                  <Calendar className="w-5 h-5" />
                </div>
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">সর্বশেষ দান</div>
                <div className="text-sm font-bold text-gray-900 mt-1">{formatDate(form.last_donation_date)}</div>
              </div>
              <div className={`card p-5 bg-gradient-to-br ${statusOk ? 'from-green-50 to-white' : 'from-amber-50 to-white'}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${statusOk ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">পরবর্তীতে যোগ্য</div>
                <div className="text-sm font-bold text-gray-900 mt-1">{formatDate(form.next_donation_date)}</div>
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <div className="lg:col-span-2">
            <div className="card p-6 md:p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-primary-600" />
                প্রোফাইল তথ্য
              </h3>

              <form onSubmit={handleSave} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">পুরো নাম</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      disabled={!editing}
                      className={`input-field ${!editing ? 'bg-gray-50 text-gray-600' : ''}`}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">ব্লাড গ্রুপ</label>
                    <select
                      name="blood_group"
                      value={form.blood_group}
                      onChange={handleChange}
                      disabled={!editing}
                      className={`input-field ${!editing ? 'bg-gray-50 text-gray-600' : ''}`}
                    >
                      <option value="">নির্বাচন করুন</option>
                      {BLOOD_GROUPS.map(bg => (
                        <option key={bg} value={bg}>{bg}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">ফোন নম্বর</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      disabled={!editing}
                      className={`input-field ${!editing ? 'bg-gray-50 text-gray-600' : ''}`}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">লোকেশন / শহর</label>
                    <select
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      disabled={!editing}
                      className={`input-field ${!editing ? 'bg-gray-50 text-gray-600' : ''}`}
                    >
                      <option value="">নির্বাচন করুন</option>
                      {LOCATIONS.map(loc => (
                        <option key={loc} value={loc}>{loc}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      সর্বশেষ রক্তদানের তারিখ
                      {editing && <span className="text-gray-400 font-normal"> (পরিবর্তন করলে পরবর্তী স্বয়ংক্রিয় সেট হবে)</span>}
                    </label>
                    <input
                      type="date"
                      name="last_donation_date"
                      value={form.last_donation_date}
                      onChange={handleChange}
                      disabled={!editing}
                      className={`input-field ${!editing ? 'bg-gray-50 text-gray-600' : ''}`}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">পরবর্তী যোগ্য তারিখ (৯০ দিন পর)</label>
                    <input
                      type="date"
                      name="next_donation_date"
                      value={form.next_donation_date}
                      onChange={handleChange}
                      disabled={!editing}
                      className={`input-field ${!editing ? 'bg-gray-50 text-gray-600' : ''}`}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="flex items-start gap-3 p-4 rounded-xl border border-gray-200 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors">
                      <input
                        type="checkbox"
                        name="available"
                        checked={form.available}
                        onChange={handleChange}
                        disabled={!editing}
                        className="mt-1 w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <div>
                        <div className="font-semibold text-gray-900">
                          রক্তদানে ইচ্ছুক / প্রস্তুত আছি
                        </div>
                        <div className="text-sm text-gray-600 mt-0.5">
                          এই অপশনটি চালু রাখলে আপনি হোমপেজে "ডোনেট করতে প্রস্তুত" হিসেবে দেখাবেন।
                        </div>
                      </div>
                    </label>
                  </div>
                </div>

                {editing && (
                  <button type="submit" className="btn-primary inline-flex items-center gap-2 mt-4">
                    <Save className="w-4 h-4" />
                    পরিবর্তনগুলো সংরক্ষণ করুন
                  </button>
                )}
              </form>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <Link to="/" className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center gap-1">
                  ← হোমপেজে ফিরে যান
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
