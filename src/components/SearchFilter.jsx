import { Search, MapPin, Droplets, RotateCcw } from 'lucide-react';
import { BLOOD_GROUPS, LOCATIONS } from '../data/mockData';

const SearchFilter = ({ filters, setFilters }) => {
  const handleChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    setFilters({ blood_group: '', location: '' });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100">
      <h3 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
        <Search className="w-5 h-5 text-primary-600" />
        রক্তদাতা খুঁজুন
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-4">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            <span className="flex items-center gap-1">
              <Droplets className="w-3.5 h-3.5 text-primary-600" />
              ব্লাড গ্রুপ
            </span>
          </label>
          <select
            value={filters.blood_group}
            onChange={(e) => handleChange('blood_group', e.target.value)}
            className="input-field"
          >
            <option value="">সব ব্লাড গ্রুপ</option>
            {BLOOD_GROUPS.map(bg => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-5">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-primary-600" />
              লোকেশন / এলাকা
            </span>
          </label>
          <select
            value={filters.location}
            onChange={(e) => handleChange('location', e.target.value)}
            className="input-field"
          >
            <option value="">সব লোকেশন</option>
            {LOCATIONS.map(loc => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3 flex items-end gap-2">
          <button
            onClick={handleReset}
            className="flex-1 btn-secondary flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            রিসেট
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
