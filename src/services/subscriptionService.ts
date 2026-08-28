import { SubscriptionPlan } from '../types';

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'FREE_TRIAL',
    name: 'Free Starter Trial',
    priceNgn: 0,
    interval: 'free',
    periodText: 'Free trial (Week 1)',
    maxChildren: 1,
    features: ['Access to Week 1 Lessons', 'Teacher Amaka & Tunde Intro', 'Basic Progress Tracker'],
  },
  {
    id: 'TERMLY_ALL_ACCESS',
    name: 'Termly All-Access Pass',
    priceNgn: 12500,
    interval: 'term',
    periodText: 'per school term (4 months)',
    maxChildren: 3,
    features: [
      'Full 12-Week Curriculum (Primary 1-6)',
      'All 7 NERDC Subjects',
      'Unlimited 45-min AI Home Lessons',
      'Interactive Teaching Aids & Remediation',
      'AI Parent Diagnostic Reports',
    ],
    isPopular: true,
  },
  {
    id: 'ANNUAL_FAMILY',
    name: 'Annual Family Mastery Plan',
    priceNgn: 30000,
    interval: 'annual',
    periodText: 'per academic year (12 months)',
    maxChildren: 5,
    features: [
      'Everything in Termly Pass',
      'Full Academic Year (3 Terms)',
      'Priority Offline Mode Support',
      'Direct Home Lesson Tutor Coaching',
    ],
  },
];

export const subscriptionService = {
  getPlans: () => SUBSCRIPTION_PLANS,
};
