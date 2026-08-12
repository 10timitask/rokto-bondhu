import { Phone, MapPin, Calendar, Droplets, CheckCircle2, Clock } from 'lucide-react';
import { isEligibleToDonate } from '../data/mockData';

const DonorCard = ({ donor }) => {
  const eligible = isEligibleToDonate(donor.next_donation_date);
  const available = donor.available && eligible;

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    return date.toLocaleDateString('bn-BD', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="card p-6 flex flex-col gap-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary-50 rounded-bl-full" />

      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="badge-blood flex items-center gap-1">
              <Droplets className="w-3.5 h-3.5" />
              {donor.blood_group}
            </span>
            {available ? (
              <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-green-50 text-green-700 border border-green-200 font-medium">
                <CheckCircle2 className="w-3 h-3" />
                ডোনেট করতে প্রস্তুত
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 font-medium">
                <Clock className="w-3 h-3" />
                অনুপলব্ধ
              </span>
            )}
          </div>
          <h3 className="text-lg font-bold text-gray-900">{donor.name}</h3>
        </div>

        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center text-primary-700 font-bold text-xl flex-shrink-0">
          {donor.name.charAt(0)}
        </div>
      </div>

      <div className="space-y-2.5 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span>{donor.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span>সর্বশেষ দান: {formatDate(donor.last_donation_date)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span>পরবর্তীতে যোগ্য: {formatDate(donor.next_donation_date)}</span>
        </div>
      </div>

      <div className="pt-3 mt-auto border-t border-gray-100">
        <a
          href={`tel:${donor.phone}`}
          className="flex items-center justify-center gap-2 w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors"
        >
          <Phone className="w-4 h-4" />
          কল করুন: {donor.phone}
        </a>
      </div>
    </div>
  );
};

export default DonorCard;
