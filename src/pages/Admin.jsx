import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  Users,
  Droplets,
  Search as SearchIcon,
  Edit3,
  Trash2,
  X,
  Save,
  AlertTriangle,
  Phone,
  MapPin,
  Calendar,
  ShieldCheck,
  UserPlus,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BLOOD_GROUPS, LOCATIONS, calculateNextDonationDate } from '../data/mockData';

const Admin = () => {
  const { currentUser, getDonors, updateProfile, deleteUser } = useAuth();
  const [search, setSearch] = useState('');
  const [bloodFilter, setBloodFilter] = useState('');
  const [locFilter, setLocFilter] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [success, setSuccess] = useState('');

  if (!currentUser) return <Navigate to="/login" replace />;
  if (currentUser.role !== 'admin') return <Navigate to="/dashboard" replace />;

  const allDonors = getDonors();

  const filtered = allDonors.filter(d => {
    const s = search.toLowerCase();
    const matchSearch = !s ||
      d.name.toLowerCase().includes(s) ||
      d.phone.includes(s) ||
      d.email.toLowerCase().includes(s);
    const matchBg = !bloodFilter || d.blood_group === bloodFilter;
    const matchLoc = !locFilter || d.location === locFilter;
    return matchSearch && matchBg && matchLoc;
  });

  const startEdit = (donor) => {
    setEditingId(donor.id);
    setEditForm({
      name: donor.name,
      email: donor.email,
      phone: donor.phone,
      blood_group: donor.blood_group,
      location: donor.location,
      last_donation_date: donor.last_donation_date || '',
      next_donation_date: donor.next_donation_date || '',
      available: donor.available ?? true
    });
    setSuccess('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    setEditForm(prev => {
      if (name === 'last_donation_date') {
        const next = val ? calculateNextDonationDate(val) : prev.next_donation_date;
        return { ...prev, last_donation_date: val, next_donation_date: next };
      }
      return { ...prev, [name]: val };
    });
  };

  const saveEdit = (id) => {
    const result = updateProfile(id, editForm);
    if (result.success) {
      setSuccess('ডোনার তথ্য সফলভাবে আপডেট হয়েছে');
      setTimeout(() => setSuccess(''), 3000);
      cancelEdit();
    }
  };

  const doDelete = (id) => {
    deleteUser(id);
    setConfirmDelete(null);
    setSuccess('ডোনার ডিলিট হয়েছে');
    setTimeout(() => setSuccess(''), 3000);
  };

  const formatDate = (d) => {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('bn-BD', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const stats = {
    total: allDonors.length,
    available: allDonors.filter(d => d.available).length,
    byBlood: BLOOD_GROUPS.reduce((acc, bg) => {
      acc[bg] = allDonors.filter(d => d.blood_group === bg).length;
      return acc;
    }, {})
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-2">
              <ShieldCheck className="w-8 h-8 text-primary-600" />
              অ্যাডমিন ড্যাশবোর্ড
            </h1>
            <p className="text-gray-600 mt-1">সব ডোনারের তথ্য পরিচালনা করুন</p>
          </div>
          <div className="text-sm text-gray-500 flex items-center gap-2">
            <UserPlus className="w-4 h-4" />
            স্বাগতম, {currentUser.name}
          </div>
        </div>

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3 text-green-700">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>{success}</span>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-8">
          <div className="card p-5 bg-gradient-to-br from-primary-50 to-white">
            <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">মোট ডোনার</div>
            <div className="text-3xl font-extrabold text-gray-900 mt-1">{stats.total}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-primary-600">
              <Users className="w-3 h-3" />
              নিবন্ধিত
            </div>
          </div>
          <div className="card p-5 bg-gradient-to-br from-green-50 to-white">
            <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">প্রস্তুত আছেন</div>
            <div className="text-3xl font-extrabold text-gray-900 mt-1">{stats.available}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-green-600">
              <CheckCircle2 className="w-3 h-3" />
              সর্বসাধারণ্যে
            </div>
          </div>
          {['O+', 'A+', 'B+'].map(bg => (
            <div key={bg} className="card p-5">
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">{bg} ব্লাড গ্রুপ</div>
              <div className="text-3xl font-extrabold text-gray-900 mt-1">{stats.byBlood[bg] || 0}</div>
              <div className="flex items-center gap-1 mt-2 text-xs text-primary-600">
                <Droplets className="w-3 h-3" />
                ডোনার
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="card p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">সার্চ (নাম / ফোন / ইমেইল)</label>
              <div className="relative">
                <SearchIcon className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="খুঁজুন..."
                  className="input-field pl-10"
                />
              </div>
            </div>
            <div className="md:col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">ব্লাড গ্রুপ</label>
              <select
                value={bloodFilter}
                onChange={(e) => setBloodFilter(e.target.value)}
                className="input-field"
              >
                <option value="">সব</option>
                {BLOOD_GROUPS.map(bg => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">লোকেশন</label>
              <select
                value={locFilter}
                onChange={(e) => setLocFilter(e.target.value)}
                className="input-field"
              >
                <option value="">সব</option>
                {LOCATIONS.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-1 flex items-end">
              <button
                onClick={() => { setSearch(''); setBloodFilter(''); setLocFilter(''); }}
                className="btn-secondary w-full text-center text-sm"
              >
                ক্লিয়ার
              </button>
            </div>
          </div>
          <div className="text-sm text-gray-500 mt-3">
            মোট <span className="font-semibold text-gray-700">{filtered.length}</span> টি রেজাল্ট পাওয়া গেছে
          </div>
        </div>

        {/* Donors Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-left text-xs font-semibold text-gray-600 uppercase tracking-wide">
                  <th className="px-6 py-4">#</th>
                  <th className="px-6 py-4">ডোনার</th>
                  <th className="px-6 py-4">ব্লাড গ্রুপ</th>
                  <th className="px-6 py-4">লোকেশন</th>
                  <th className="px-6 py-4">ফোন</th>
                  <th className="px-6 py-4">সর্বশেষ দান</th>
                  <th className="px-6 py-4">পরবর্তী</th>
                  <th className="px-6 py-4">অ্যাভেলেবল</th>
                  <th className="px-6 py-4 text-right">একশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="9" className="px-6 py-12 text-center text-gray-500">
                      <div className="flex flex-col items-center gap-2">
                        <SearchIcon className="w-8 h-8 text-gray-300" />
                        <div>কোনো ডোনার পাওয়া যায়নি</div>
                      </div>
                    </td>
                  </tr>
                )}
                {filtered.map((d, i) => {
                  const isEditing = editingId === d.id;
                  return (
                    <>
                      <tr key={d.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-gray-500 font-medium">{i + 1}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
                              {isEditing ? editForm.name?.charAt(0) : d.name.charAt(0)}
                            </div>
                            <div>
                              {isEditing ? (
                                <input
                                  name="name"
                                  value={editForm.name}
                                  onChange={handleEditChange}
                                  className="input-field text-sm py-1 px-2 w-40"
                                />
                              ) : (
                                <>
                                  <div className="font-semibold text-gray-900">{d.name}</div>
                                  <div className="text-xs text-gray-500">{d.email}</div>
                                </>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {isEditing ? (
                            <select
                              name="blood_group"
                              value={editForm.blood_group}
                              onChange={handleEditChange}
                              className="input-field text-sm py-1 px-2"
                            >
                              {BLOOD_GROUPS.map(bg => (
                                <option key={bg} value={bg}>{bg}</option>
                              ))}
                            </select>
                          ) : (
                            <span className="badge-blood">{d.blood_group}</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {isEditing ? (
                            <select
                              name="location"
                              value={editForm.location}
                              onChange={handleEditChange}
                              className="input-field text-sm py-1 px-2"
                            >
                              {LOCATIONS.map(loc => (
                                <option key={loc} value={loc}>{loc}</option>
                              ))}
                            </select>
                          ) : (
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-gray-400" />
                              {d.location}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          {isEditing ? (
                            <input
                              name="phone"
                              value={editForm.phone}
                              onChange={handleEditChange}
                              className="input-field text-sm py-1 px-2 w-36"
                            />
                          ) : (
                            <div className="flex items-center gap-1 text-gray-700">
                              <Phone className="w-3.5 h-3.5 text-gray-400" />
                              {d.phone}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          {isEditing ? (
                            <input
                              type="date"
                              name="last_donation_date"
                              value={editForm.last_donation_date}
                              onChange={handleEditChange}
                              className="input-field text-sm py-1 px-2"
                            />
                          ) : (
                            <div className="flex items-center gap-1 text-gray-700">
                              <Calendar className="w-3.5 h-3.5 text-gray-400" />
                              {formatDate(d.last_donation_date)}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          {isEditing ? (
                            <input
                              type="date"
                              name="next_donation_date"
                              value={editForm.next_donation_date}
                              onChange={handleEditChange}
                              className="input-field text-sm py-1 px-2"
                            />
                          ) : (
                            <div className="flex items-center gap-1 text-gray-700">
                              <Calendar className="w-3.5 h-3.5 text-gray-400" />
                              {formatDate(d.next_donation_date)}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          {isEditing ? (
                            <label className="inline-flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                name="available"
                                checked={editForm.available}
                                onChange={handleEditChange}
                                className="w-4 h-4 text-primary-600 border-gray-300 rounded"
                              />
                              <span className="text-xs text-gray-600">হ্যাঁ</span>
                            </label>
                          ) : (
                            d.available ? (
                              <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-green-50 text-green-700 border border-green-200 font-medium">
                                <CheckCircle2 className="w-3 h-3" /> হ্যাঁ
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-medium">
                                <AlertTriangle className="w-3 h-3" /> না
                              </span>
                            )
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            {isEditing ? (
                              <>
                                <button
                                  onClick={() => saveEdit(d.id)}
                                  className="p-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
                                  title="সংরক্ষণ"
                                >
                                  <Save className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={cancelEdit}
                                  className="p-2 rounded-lg bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors"
                                  title="বাতিল"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => startEdit(d)}
                                  className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                                  title="এডিট"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => setConfirmDelete(d)}
                                  className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                                  title="ডিলিট"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                      {isEditing && (
                        <tr className="bg-blue-50/50">
                          <td colSpan="9" className="px-6 py-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                              <div>
                                <label className="block text-xs font-medium text-gray-600 mb-1">ইমেইল</label>
                                <input
                                  name="email"
                                  value={editForm.email}
                                  onChange={handleEditChange}
                                  className="input-field"
                                />
                              </div>
                              <div className="md:col-span-2 flex items-end gap-2">
                                <button
                                  onClick={() => saveEdit(d.id)}
                                  className="btn-primary inline-flex items-center gap-2"
                                >
                                  <Save className="w-4 h-4" />
                                  সব পরিবর্তন সংরক্ষণ করুন
                                </button>
                                <button onClick={cancelEdit} className="btn-secondary">
                                  বাতিল
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Delete Confirm Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">ডোনার ডিলিট করুন</h3>
                <p className="text-gray-600 mt-1">
                  আপনি কী নিশ্চিত <strong>"{confirmDelete.name}"</strong> -এর অ্যাকাউন্ট ডিলিট করতে?
                  এটি পূর্বাবস্থায় ফেরানো যাবে না।
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="btn-secondary"
              >
                বাতিল
              </button>
              <button
                onClick={() => doDelete(confirmDelete.id)}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors inline-flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                নিশ্চিত করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
