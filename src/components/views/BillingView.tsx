import { Check, Zap, Building2, Sparkles } from 'lucide-react';

interface Plan {
  name: string;
  price: string;
  period: string;
  icon: React.ReactNode;
  borderClass: string;
  badge: string | null;
  features: string[];
  cta: string;
  ctaClass: string;
  current: boolean;
}

const PLANS: Plan[] = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    icon: <Sparkles size={20} className="text-gray-400" />,
    borderClass: 'border-gray-200',
    badge: null,
    features: [
      'Unlimited static QR codes',
      'All QR code types',
      'PNG & SVG download',
      'Basic customization',
      'Community support',
    ],
    cta: 'Current Plan',
    ctaClass: 'bg-gray-100 text-gray-500 cursor-default',
    current: true,
  },
  {
    name: 'Pro',
    price: '$9',
    period: 'per month',
    icon: <Zap size={20} className="text-yellow-400" />,
    borderClass: 'border-blue-400 ring-2 ring-blue-400',
    badge: 'Most Popular',
    features: [
      'Everything in Free',
      'Dynamic QR codes',
      'Scan analytics',
      'Custom domain',
      'Logo upload',
      'Priority support',
    ],
    cta: 'Upgrade to Pro',
    ctaClass: 'bg-blue-500 hover:bg-blue-600 text-white',
    current: false,
  },
  {
    name: 'Business',
    price: '$29',
    period: 'per month',
    icon: <Building2 size={20} className="text-blue-400" />,
    borderClass: 'border-blue-200',
    badge: null,
    features: [
      'Everything in Pro',
      'Unlimited team members',
      'White-label QR codes',
      'API access',
      'Bulk creation',
      'Dedicated support',
    ],
    cta: 'Upgrade to Business',
    ctaClass: 'bg-blue-500 hover:bg-blue-600 text-white',
    current: false,
  },
];

export const BillingView = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Billing & Plans</h1>
        <p className="text-sm text-gray-500 mt-1">You are currently on the <strong>Free</strong> plan.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {PLANS.map(plan => (
          <div key={plan.name} className={`bg-white rounded-2xl border-2 p-6 flex flex-col gap-4 relative ${plan.borderClass}`}>
            {plan.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider whitespace-nowrap">
                {plan.badge}
              </div>
            )}
            <div className="flex items-center gap-2">
              {plan.icon}
              <p className="font-bold text-gray-900">{plan.name}</p>
            </div>
            <div>
              <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
              <span className="text-sm text-gray-400 ml-1">{plan.period}</span>
            </div>
            <ul className="space-y-2 flex-1">
              {plan.features.map(f => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                  <Check size={14} className="text-blue-500 shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
            <button className={`w-full py-2.5 rounded-xl text-sm font-semibold transition ${plan.ctaClass}`}>
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 rounded-2xl p-5 text-sm text-blue-700">
        <strong>Need a custom plan?</strong> Contact us for enterprise pricing and volume discounts.
      </div>
    </div>
  );
};
