import { Heart, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/logo.png"
                alt="রক্ত বন্ধু - Rokto Bondhu"
                className="h-14 w-auto object-contain brightness-0 invert opacity-90"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              রক্ত বন্ধু একটি আধুনিক ওয়েব প্ল্যাটফর্ম যার লক্ষ্য জরুরি সময়ে রক্তদাতা সন্ধান করতে সাহায্য করা।
              আমরা বিশ্বাস করি প্রতিটি রক্তদান একটি জীবন বাঁচায়।
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <Heart className="w-4 h-4 text-primary-500 fill-primary-500" />
              <span>সঙ্গে কাজ করুন, জীবন বাঁচান</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">দ্রুত লিংক</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-primary-400 transition-colors">হোম</a></li>
              <li><a href="/register" className="hover:text-primary-400 transition-colors">রক্তদাতা হন</a></li>
              <li><a href="/login" className="hover:text-primary-400 transition-colors">লগইন</a></li>
              <li><a href="/#donors" className="hover:text-primary-400 transition-colors">ডোনার খুঁজুন</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">যোগাযোগ</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary-500" />
                <span>০১৭০০-০০০০০০</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary-500" />
                <span>info@roktobondhu.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" />
                <span>ঢাকা, বাংলাদেশ</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} রক্ত বন্ধু। সর্বস্বত্ব সংরক্ষিত।</p>
          <p className="flex items-center gap-1">
            তৈরি করা হয়েছে <Heart className="w-4 h-4 text-primary-500 fill-primary-500" /> দিয়ে
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
