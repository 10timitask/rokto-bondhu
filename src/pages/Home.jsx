import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Droplets, Users, Heart, Shield, ArrowRight, Search as SearchIcon } from 'lucide-react';
import SearchFilter from '../components/SearchFilter';
import DonorCard from '../components/DonorCard';
import { useAuth } from '../context/AuthContext';
import { isEligibleToDonate } from '../data/mockData';

const Home = () => {
  const { getDonors, currentUser } = useAuth();
  const [filters, setFilters] = useState({ blood_group: '', location: '' });

  const donors = getDonors();

  const filteredDonors = useMemo(() => {
    return donors.filter(donor => {
      if (filters.blood_group && donor.blood_group !== filters.blood_group) return false;
      if (filters.location && donor.location !== filters.location) return false;
      return true;
    });
  }, [donors, filters]);

  const stats = useMemo(() => {
    const total = donors.length;
    const available = donors.filter(d => d.available && isEligibleToDonate(d.next_donation_date)).length;
    return { total, available };
  }, [donors]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-300 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                <Heart className="w-4 h-4 fill-white" />
                বাংলাদেশের নির্ভরযোগ্য রক্তদাতা প্ল্যাটফর্ম
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                জরুরি মুহূর্তে
                <br />
                <span className="text-primary-200">রক্ত পান সহজেই</span>
              </h1>

              <p className="text-lg md:text-xl text-primary-100 leading-relaxed mb-8 max-w-xl">
                রক্ত বন্ধু - আপনার বিশ্বস্ত সহচর। এখানে নিবন্ধন করুন একজন রক্তদাতা হিসেবে,
                অথবা আপনার প্রয়োজনে নিকটস্থ রক্তদাতা খুঁজুন কয়েক সেকেন্ডের মধ্যে।
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                {!currentUser && (
                  <Link
                    to="/register"
                    className="inline-flex items-center justify-center gap-2 bg-white text-primary-700 font-bold py-3.5 px-7 rounded-xl hover:bg-primary-50 transition-all shadow-lg hover:shadow-xl text-lg"
                  >
                    <Droplets className="w-5 h-5" />
                    রক্তদাতা হন
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                )}
                <a
                  href="#donors"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-bold py-3.5 px-7 rounded-xl hover:bg-white/20 transition-all text-lg"
                >
                  <SearchIcon className="w-5 h-5" />
                  ডোনার খুঁজুন
                </a>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/20 max-w-md">
                <div>
                  <div className="text-3xl md:text-4xl font-extrabold">{stats.total}+</div>
                  <div className="text-sm text-primary-200 mt-1">নিবন্ধিত ডোনার</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-extrabold">{stats.available}+</div>
                  <div className="text-sm text-primary-200 mt-1">সক্রিয় ডোনার</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-extrabold">২৪/৭</div>
                  <div className="text-sm text-primary-200 mt-1">সেবা</div>
                </div>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 space-y-4">
                  {[
                    { name: 'রহিম আহমেদ', bg: 'O+', loc: 'ঢাকা' },
                    { name: 'ফাতিমা খাতুন', bg: 'A+', loc: 'চট্টগ্রাম' },
                    { name: 'মো: হাসান', bg: 'B+', loc: 'রাজশাহী' }
                  ].map((d, i) => (
                    <div key={i} className="flex items-center justify-between bg-white rounded-xl p-4 shadow-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-lg">
                          {d.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{d.name}</div>
                          <div className="text-sm text-gray-500">{d.loc}</div>
                        </div>
                      </div>
                      <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full font-bold text-sm border border-primary-200">
                        {d.bg}
                      </span>
                    </div>
                  ))}
                  <div className="text-center text-sm text-primary-100 pt-2">
                    এবং আরও {stats.total - 3} জন ডোনার...
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            কেন বেছে নিবেন <span className="text-primary-600">রক্ত বন্ধু</span>?
          </h2>
          <p className="text-gray-600 text-lg">
            আমাদের প্ল্যাটফর্ম ব্যবহার করে জরুরি মুহূর্তে দ্রুত নির্ভরযোগ্য রক্তদাতা খুঁজুন
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: SearchIcon, title: 'দ্রুত সার্চ', desc: 'ব্লাড গ্রুপ ও লোকেশন দিয়ে কয়েক সেকেন্ডের মধ্যে ডোনার খুঁজুন' },
            { icon: Users, title: 'বিশ্বস্ত কমিউনিটি', desc: 'হাজারো নিবন্ধিত ও যাচাইকৃত রক্তদাতা আমাদের রয়েছে' },
            { icon: Shield, title: 'নিরাপদ ব্যবস্থা', desc: 'প্রতিটি ডোনারের তথ্য পর্যাবেক্ষণাধীন ও নির্ভরযোগ্য' }
          ].map((f, i) => (
            <div key={i} className="card p-8 text-center group">
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors">
                <f.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Search + Donor List */}
      <section id="donors" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="mb-8">
          <SearchFilter filters={filters} setFilters={setFilters} />
        </div>

        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
              রক্তদাতাদের তালিকা
            </h2>
            <p className="text-gray-600 mt-1">
              মোট <span className="font-semibold text-primary-600">{filteredDonors.length}</span> জন ডোনার পাওয়া গেছে
            </p>
          </div>
          {!currentUser && (
            <Link to="/register" className="btn-primary inline-flex items-center gap-2">
              <Droplets className="w-4 h-4" />
              নতুন ডোনার হন
            </Link>
          )}
        </div>

        {filteredDonors.length === 0 ? (
          <div className="card p-16 text-center">
            <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center">
              <SearchIcon className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">কোনো ডোনার পাওয়া যায়নি</h3>
            <p className="text-gray-600 max-w-md mx-auto mb-6">
              আপনার নির্বাচিত ফিল্টার অনুযায়ী কোনো রক্তদাতা পাওয়া যায়নি। অন্য কোনো ব্লাড গ্রুপ বা লোকেশন চেষ্টা করুন।
            </p>
            <button onClick={() => setFilters({ blood_group: '', location: '' })} className="btn-secondary">
              ফিল্টার ক্লিয়ার করুন
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDonors.map(donor => (
              <DonorCard key={donor.id} donor={donor} />
            ))}
          </div>
        )}
      </section>

      {/* CTA Banner */}
      <section className="bg-primary-50 border-t border-b border-primary-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                আজই রক্তদান করুন, <span className="text-primary-600">একটি জীবন বাঁচান</span>
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                প্রতি ৩ মাস পর পর রক্তদান করা স্বাস্থ্যের জন্য ভালো। আপনার এক দান আরেকটি পরিবারকে হতাশার গভীর থেকে বেরিয়ে আসতে পারে।
              </p>
              {!currentUser ? (
                <Link to="/register" className="btn-primary inline-flex items-center gap-2 text-base py-3 px-6">
                  রেজিস্ট্রেশন করুন
                  <ArrowRight className="w-5 h-5" />
                </Link>
              ) : (
                <a href="#donors" className="btn-primary inline-flex items-center gap-2 text-base py-3 px-6">
                  ডোনার দেখুন
                  <ArrowRight className="w-5 h-5" />
                </a>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                <div key={bg} className="bg-white rounded-xl p-5 text-center border border-primary-100 shadow-sm">
                  <div className="text-2xl font-extrabold text-primary-600">{bg}</div>
                  <div className="text-xs text-gray-500 mt-1">ব্লাড গ্রুপ</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
