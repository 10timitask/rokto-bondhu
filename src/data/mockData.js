export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const LOCATIONS = [
  'Dhaka',
  'Chittagong',
  'Rajshahi',
  'Khulna',
  'Barisal',
  'Sylhet',
  'Rangpur',
  'Mymensingh',
  'Gazipur',
  'Narayanganj',
  'Comilla',
  'Jessore'
];

export const getInitialDonors = () => [
  {
    id: 1,
    name: 'Rahim Ahmed',
    email: 'rahim@example.com',
    password: 'password123',
    blood_group: 'O+',
    phone: '01711223344',
    location: 'Dhaka',
    last_donation_date: '2026-04-15',
    next_donation_date: '2026-07-15',
    role: 'donor',
    available: true,
    created_at: '2026-01-10T10:00:00Z'
  },
  {
    id: 2,
    name: 'Fatima Khatun',
    email: 'fatima@example.com',
    password: 'password123',
    blood_group: 'A+',
    phone: '01811223355',
    location: 'Chittagong',
    last_donation_date: '2026-03-10',
    next_donation_date: '2026-06-10',
    role: 'donor',
    available: true,
    created_at: '2026-02-05T09:30:00Z'
  },
  {
    id: 3,
    name: 'Md. Hasan',
    email: 'hasan@example.com',
    password: 'password123',
    blood_group: 'B+',
    phone: '01911223366',
    location: 'Rajshahi',
    last_donation_date: '2026-05-20',
    next_donation_date: '2026-08-20',
    role: 'donor',
    available: false,
    created_at: '2026-01-20T14:15:00Z'
  },
  {
    id: 4,
    name: 'Nusrat Jahan',
    email: 'nusrat@example.com',
    password: 'password123',
    blood_group: 'AB+',
    phone: '01611223377',
    location: 'Khulna',
    last_donation_date: '2026-02-01',
    next_donation_date: '2026-05-01',
    role: 'donor',
    available: true,
    created_at: '2026-03-01T11:00:00Z'
  },
  {
    id: 5,
    name: 'Karim Uddin',
    email: 'karim@example.com',
    password: 'password123',
    blood_group: 'O-',
    phone: '01511223388',
    location: 'Sylhet',
    last_donation_date: '2026-06-01',
    next_donation_date: '2026-09-01',
    role: 'donor',
    available: true,
    created_at: '2026-02-15T16:45:00Z'
  },
  {
    id: 6,
    name: 'Ayesha Begum',
    email: 'ayesha@example.com',
    password: 'password123',
    blood_group: 'A-',
    phone: '01311223399',
    location: 'Dhaka',
    last_donation_date: '2026-01-15',
    next_donation_date: '2026-04-15',
    role: 'donor',
    available: true,
    created_at: '2026-04-10T08:20:00Z'
  },
  {
    id: 7,
    name: 'Tanvir Rahman',
    email: 'tanvir@example.com',
    password: 'password123',
    blood_group: 'B-',
    phone: '01722334455',
    location: 'Barisal',
    last_donation_date: '2026-05-05',
    next_donation_date: '2026-08-05',
    role: 'donor',
    available: true,
    created_at: '2026-03-20T12:10:00Z'
  },
  {
    id: 8,
    name: 'Sadia Chowdhury',
    email: 'sadia@example.com',
    password: 'password123',
    blood_group: 'AB-',
    phone: '01822334466',
    location: 'Rangpur',
    last_donation_date: '2026-04-25',
    next_donation_date: '2026-07-25',
    role: 'donor',
    available: false,
    created_at: '2026-01-25T10:50:00Z'
  },
  {
    id: 999,
    name: 'System Admin',
    email: 'admin@roktobondhu.com',
    password: 'admin123',
    blood_group: 'O+',
    phone: '01700000000',
    location: 'Dhaka',
    last_donation_date: null,
    next_donation_date: null,
    role: 'admin',
    available: false,
    created_at: '2025-12-01T00:00:00Z'
  }
];

export const calculateNextDonationDate = (lastDate) => {
  if (!lastDate) return null;
  const last = new Date(lastDate);
  const next = new Date(last);
  next.setDate(next.getDate() + 90);
  return next.toISOString().split('T')[0];
};

export const isEligibleToDonate = (nextDate) => {
  if (!nextDate) return true;
  const today = new Date();
  const next = new Date(nextDate);
  return today >= next;
};
