import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, Zap, Building2, Users, ArrowRight, Shield, CreditCard } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { useAuth } from '../context/AuthContext';

const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'forever',
    description: 'Perfect for getting started with lab result analysis.',
    icon: Zap,
    color: '#64748b',
    paddleProductId: null,
    features: [
      { text: '3 reports per month', included: true },
      { text: 'AI-powered analysis', included: true },
      { text: '50+ biomarkers', included: true },
      { text: 'Health score', included: true },
      { text: 'PDF & image upload', included: true },
      { text: 'Doctor question generator', included: false },
      { text: 'Health trend charts', included: false },
      { text: 'PDF report download', included: false },
      { text: 'Priority support', included: false },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 9,
    period: 'month',
    description: 'For individuals who want full health tracking and insights.',
    icon: Zap,
    color: '#2e97a7',
    paddleProductId: 'pro_01',
    popular: true,
    features: [
      { text: 'Unlimited reports', included: true },
      { text: 'AI-powered analysis', included: true },
      { text: '150+ biomarkers', included: true },
      { text: 'Health score', included: true },
      { text: 'PDF & image upload', included: true },
      { text: 'Doctor question generator', included: true },
      { text: 'Health trend charts', included: true },
      { text: 'PDF report download', included: true },
      { text: 'Priority support', included: true },
    ],
  },
  {
    id: 'doctor',
    name: 'Doctor',
    price: 29,
    period: 'month',
    description: 'For healthcare providers and clinics managing patient reports.',
    icon: Building2,
    color: '#7c3aed',
    paddleProductId: 'doc_01',
    features: [
      { text: 'Unlimited reports', included: true },
      { text: 'AI-powered analysis', included: true },
      { text: '150+ biomarkers', included: true },
      { text: 'Clinic dashboard', included: true },
      { text: 'Patient management', included: true },
      { text: 'Doctor question generator', included: true },
      { text: 'Advanced trend charts', included: true },
      { text: 'Branded PDF reports', included: true },
      { text: 'Dedicated support', included: true },
    ],
  },
];

const FAQS = [
  {
    q: 'Is my health data secure?',
    a: 'Yes. All data is encrypted at rest and in transit. We are HIPAA compliant and never share your health information with third parties.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Absolutely. Cancel anytime from your account settings. You retain access until the end of your billing period.',
  },
  {
    q: 'What file formats are supported?',
    a: 'We support PDF reports, images (JPG, PNG, HEIC), and manual entry of lab values. Most major laboratory formats are supported.',
  },
  {
    q: 'How accurate is the AI analysis?',
    a: 'Our AI uses clinically-validated reference ranges and is trained on medical literature. Results are for informational purposes — always verify with your doctor.',
  },
  {
    q: 'Do you offer refunds?',
    a: 'Yes. We offer a 14-day money-back guarantee on paid plans. See our Refund Policy for details.',
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-surface-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left py-4 flex items-center justify-between"
      >
        <span className="font-medium text-surface-900 text-sm pr-4">{q}</span>
        <span className={`text-surface-400 transition-transform ${open ? 'rotate-180' : ''}`}>▼</span>
      </button>
      {open && (
        <div className="pb-4 text-sm text-surface-600 leading-relaxed animate-fade-in">{a}</div>
      )}
    </div>
  );
}

export default function Pricing() {
  const { user, updatePlan, isAuthenticated } = useAuth();
  const [billing, setBilling] = useState('monthly');
  const [checkoutLoading, setCheckoutLoading] = useState(null);

  const handleCheckout = async (plan) => {
    if (!isAuthenticated) {
      window.location.href = '/auth?mode=signup';
      return;
    }

    if (plan.id === 'free') {
      updatePlan('free');
      return;
    }

    setCheckoutLoading(plan.id);

    // Initialize Paddle checkout
    // In production: load Paddle.js and open checkout
    // window.Paddle.Checkout.open({ product: plan.paddleProductId, email: user.email })
    
    // Demo: simulate payment success
    await new Promise(r => setTimeout(r, 1500));
    updatePlan(plan.id);
    setCheckoutLoading(null);
    alert(`✅ Successfully upgraded to ${plan.name} plan! (Demo mode)`);
  };

  const getPrice = (plan) => {
    if (billing === 'annual') return Math.round(plan.price * 0.8);
    return plan.price;
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-b from-surface-50 to-white pt-16 pb-4 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <span className="inline-block bg-primary-100 text-primary-700 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Simple, Transparent Pricing
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-surface-900 mb-4">
            Choose Your <span className="gradient-text">Health Plan</span>
          </h1>
          <p className="text-surface-500 text-lg mb-8">
            Start free. Upgrade when you need more. No hidden fees.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex bg-surface-100 rounded-xl p-1">
            {['monthly', 'annual'].map(b => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${billing === b ? 'bg-white text-surface-900 shadow-sm' : 'text-surface-500'}`}
              >
                {b === 'annual' ? 'Annual (Save 20%)' : 'Monthly'}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((plan) => {
            const isCurrentPlan = user?.plan === plan.id;
            const price = getPrice(plan);
            const Icon = plan.icon;

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-7 border transition-all ${
                  plan.popular
                    ? 'pricing-card-pro shadow-2xl scale-[1.02]'
                    : 'bg-white border-surface-200 shadow-sm hover:shadow-md'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center"
                    style={{ background: plan.popular ? 'rgba(255,255,255,0.15)' : plan.color + '15' }}
                  >
                    <Icon className="w-5 h-5" style={{ color: plan.popular ? 'white' : plan.color }} />
                  </div>
                  <div>
                    <h3 className={`font-display font-bold text-xl ${plan.popular ? 'text-white' : 'text-surface-900'}`}>
                      {plan.name}
                    </h3>
                  </div>
                </div>

                <div className="mb-5">
                  <div className="flex items-baseline gap-1">
                    <span className={`text-4xl font-display font-bold ${plan.popular ? 'text-white' : 'text-surface-900'}`}>
                      ${price}
                    </span>
                    {plan.price > 0 && (
                      <span className={`text-sm ${plan.popular ? 'text-primary-200' : 'text-surface-400'}`}>
                        /{plan.period}
                      </span>
                    )}
                  </div>
                  {billing === 'annual' && plan.price > 0 && (
                    <p className={`text-xs mt-1 ${plan.popular ? 'text-primary-300' : 'text-emerald-600'}`}>
                      Save ${(plan.price - price) * 12}/year
                    </p>
                  )}
                  <p className={`text-sm mt-2 leading-relaxed ${plan.popular ? 'text-primary-200' : 'text-surface-500'}`}>
                    {plan.description}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-7">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-sm">
                      {f.included ? (
                        <Check className={`w-4 h-4 flex-shrink-0 ${plan.popular ? 'text-primary-300' : 'text-emerald-500'}`} />
                      ) : (
                        <X className="w-4 h-4 flex-shrink-0 text-surface-300" />
                      )}
                      <span className={f.included ? (plan.popular ? 'text-primary-100' : 'text-surface-700') : (plan.popular ? 'text-primary-400/50' : 'text-surface-400')}>
                        {f.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => handleCheckout(plan)}
                  disabled={checkoutLoading === plan.id || isCurrentPlan}
                  className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                    isCurrentPlan
                      ? 'bg-emerald-100 text-emerald-700 cursor-default'
                      : plan.popular
                      ? 'bg-white text-primary-700 hover:bg-primary-50 shadow-lg'
                      : 'btn btn-primary'
                  }`}
                >
                  {checkoutLoading === plan.id ? (
                    <><span className="animate-spin">⟳</span> Processing...</>
                  ) : isCurrentPlan ? (
                    <><Check className="w-4 h-4" /> Current Plan</>
                  ) : plan.price === 0 ? (
                    'Get Started Free'
                  ) : (
                    <><CreditCard className="w-4 h-4" /> Upgrade to {plan.name} <ArrowRight className="w-4 h-4" /></>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-6 mt-10 text-sm text-surface-500">
          {[
            { icon: Shield, text: 'HIPAA Compliant' },
            { icon: CreditCard, text: 'Secure Payments via Paddle' },
            { icon: Check, text: '14-day Money Back Guarantee' },
            { icon: Users, text: 'Cancel Anytime' },
          ].map(item => (
            <div key={item.text} className="flex items-center gap-2">
              <item.icon className="w-4 h-4 text-primary-500" />
              {item.text}
            </div>
          ))}
        </div>
      </section>

      {/* Feature comparison table */}
      <section className="max-w-4xl mx-auto px-4 pb-16">
        <h2 className="text-3xl font-display font-bold text-surface-900 text-center mb-8">Full Feature Comparison</h2>
        <div className="bg-white rounded-2xl border border-surface-200 overflow-hidden shadow-sm">
          <table className="w-full text-sm data-table">
            <thead>
              <tr>
                <th className="text-left">Feature</th>
                <th className="text-center">Free</th>
                <th className="text-center bg-primary-50">Pro</th>
                <th className="text-center">Doctor</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Monthly reports', '3', 'Unlimited', 'Unlimited'],
                ['Biomarkers covered', '50+', '150+', '150+'],
                ['PDF upload', '✓', '✓', '✓'],
                ['Image upload', '✓', '✓', '✓'],
                ['AI analysis', '✓', '✓', '✓'],
                ['Health score', '✓', '✓', '✓'],
                ['Doctor questions', '—', '✓', '✓'],
                ['Trend charts', '—', '✓', '✓'],
                ['PDF download', '—', '✓', '✓'],
                ['Patient management', '—', '—', '✓'],
                ['Clinic dashboard', '—', '—', '✓'],
                ['Branded reports', '—', '—', '✓'],
                ['Support', 'Community', 'Priority', 'Dedicated'],
              ].map(([feature, free, pro, doctor]) => (
                <tr key={feature}>
                  <td className="font-medium text-surface-700">{feature}</td>
                  <td className="text-center text-surface-500">{free}</td>
                  <td className="text-center bg-primary-50/50 font-medium text-primary-700">{pro}</td>
                  <td className="text-center text-surface-500">{doctor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-2xl mx-auto px-4 pb-20">
        <h2 className="text-3xl font-display font-bold text-surface-900 text-center mb-8">Frequently Asked Questions</h2>
        <div className="bg-white rounded-2xl border border-surface-200 shadow-sm px-6">
          {FAQS.map(faq => <FAQItem key={faq.q} {...faq} />)}
        </div>
      </section>
    </Layout>
  );
}
