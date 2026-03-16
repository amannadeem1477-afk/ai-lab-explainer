import { Link } from 'react-router-dom';
import { Activity, Upload, Brain, FileText, Shield, ChevronRight, CheckCircle, Zap, Clock, Star, ArrowRight, Microscope, Heart, TrendingUp, Users } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { useAuth } from '../context/AuthContext';

const FEATURES = [
  {
    icon: Upload,
    title: 'Upload Any Format',
    desc: 'PDF, images, or manual entry — our system handles all lab report formats from any laboratory.',
    color: '#2e97a7',
  },
  {
    icon: Brain,
    title: 'AI-Powered Analysis',
    desc: 'Advanced AI explains each biomarker in plain language, with personalized context for your age and health profile.',
    color: '#7c3aed',
  },
  {
    icon: TrendingUp,
    title: 'Health Trends',
    desc: 'Track your biomarkers over time with beautiful charts. Spot trends before they become issues.',
    color: '#059669',
  },
  {
    icon: Heart,
    title: 'Health Score',
    desc: 'Get a comprehensive health score with breakdown across blood, metabolic, vitamins, and organ health.',
    color: '#dc2626',
  },
  {
    icon: FileText,
    title: 'Smart Questions',
    desc: 'AI generates the right questions to ask your doctor, so you get the most from every appointment.',
    color: '#d97706',
  },
  {
    icon: Shield,
    title: 'Private & Secure',
    desc: 'End-to-end encryption and HIPAA-compliant storage. Your health data stays yours, always.',
    color: '#0891b2',
  },
];

const TESTS = [
  'Hemoglobin', 'WBC', 'RBC', 'Platelets', 'Glucose', 'HbA1c',
  'Cholesterol', 'LDL / HDL', 'Triglycerides', 'Vitamin D', 'Vitamin B12',
  'Iron', 'Ferritin', 'TSH (Thyroid)', 'ALT / AST (Liver)', 'Creatinine (Kidney)',
  'BUN', 'eGFR', 'CRP (Inflammation)', 'PSA', 'Testosterone', 'Cortisol',
];

const TESTIMONIALS = [
  {
    name: 'Dr. Maria Chen',
    role: 'Internal Medicine Physician',
    text: 'I recommend this to my patients. They arrive informed and we can have deeper conversations about their care.',
    avatar: 'M',
    stars: 5,
  },
  {
    name: 'James Porter',
    role: 'Diabetes Patient',
    text: 'Finally understand what my A1C means and how my diet affects it. The trend charts are incredible.',
    avatar: 'J',
    stars: 5,
  },
  {
    name: 'Aisha Rahman',
    role: 'Health Enthusiast',
    text: 'Caught my Vitamin D deficiency before it became a problem. The AI recommendations were spot-on.',
    avatar: 'A',
    stars: 5,
  },
];

const STATS = [
  { value: '2M+', label: 'Reports Analyzed', icon: FileText },
  { value: '98%', label: 'Accuracy Rate', icon: CheckCircle },
  { value: '150+', label: 'Biomarkers Covered', icon: Microscope },
  { value: '45K+', label: 'Active Users', icon: Users },
];

export default function Landing() {
  const { isAuthenticated } = useAuth();

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient min-h-[calc(100vh-64px)] flex items-center relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-accent-200/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-primary-50 border border-primary-200 text-primary-700 text-sm font-medium px-4 py-2 rounded-full mb-6 animate-fade-up">
                <Zap className="w-4 h-4 text-primary-500" />
                AI-Powered Medical Insights
              </div>

              <h1 className="text-5xl sm:text-6xl font-display font-bold text-surface-900 leading-tight mb-6 animate-fade-up delay-100">
                Understand Your
                <br />
                <span className="gradient-text">Lab Results</span>
                <br />
                in Minutes
              </h1>

              <p className="text-lg text-surface-600 leading-relaxed mb-8 animate-fade-up delay-200 max-w-lg">
                Upload your medical lab report and receive instant AI-powered explanations. Know what your results mean, what's normal, and what to do next — in plain language.
              </p>

              <div className="flex flex-wrap gap-3 mb-10 animate-fade-up delay-300">
                <Link to={isAuthenticated ? '/upload' : '/auth?mode=signup'} className="btn btn-primary px-6 py-3 text-base">
                  <Upload className="w-5 h-5" />
                  Analyze My Lab Report
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/pricing" className="btn btn-outline px-6 py-3 text-base">
                  View Pricing
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-surface-500 animate-fade-up delay-400">
                {['Free to start', 'No credit card needed', 'HIPAA compliant'].map(item => (
                  <div key={item} className="flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Right — mock result card */}
            <div className="animate-fade-up delay-300">
              <div className="bg-white rounded-3xl shadow-2xl border border-surface-200 p-6 max-w-md mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="font-display font-bold text-surface-900 text-lg">Blood Test Results</h3>
                    <p className="text-xs text-surface-400">March 2024 · CBC Panel</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold font-mono text-lg">78</span>
                    </div>
                    <span className="text-xs text-emerald-600 font-semibold mt-1">Health Score</span>
                  </div>
                </div>

                {/* Results */}
                <div className="space-y-3">
                  {[
                    { name: 'Hemoglobin', value: '13.2 g/dL', status: 'low', color: '#d97706', bg: '#fef3c7' },
                    { name: 'WBC', value: '7.4 K/µL', status: 'normal', color: '#059669', bg: '#d1fae5' },
                    { name: 'Glucose', value: '105 mg/dL', status: 'high', color: '#dc2626', bg: '#fee2e2' },
                    { name: 'Cholesterol', value: '198 mg/dL', status: 'normal', color: '#059669', bg: '#d1fae5' },
                  ].map(item => (
                    <div key={item.name} className="flex items-center justify-between py-2.5 px-3 bg-surface-50 rounded-xl">
                      <span className="text-sm font-medium text-surface-700">{item.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono font-semibold text-surface-800">{item.value}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: item.bg, color: item.color }}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* AI insight */}
                <div className="mt-4 p-3 bg-primary-50 rounded-xl border border-primary-100">
                  <div className="flex items-start gap-2">
                    <Brain className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-primary-700 leading-relaxed">
                      <strong>AI Insight:</strong> Your hemoglobin is slightly low, suggesting mild anemia. Consider increasing iron-rich foods like spinach and red meat.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-surface-900 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map(stat => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-display font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-surface-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-surface-900 mb-4">
              Everything You Need to{' '}
              <span className="gradient-text">Take Control</span>
            </h2>
            <p className="text-lg text-surface-500 max-w-2xl mx-auto">
              From PDF upload to personalized health insights — we make complex lab data simple and actionable.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <div key={f.title} className="p-6 rounded-2xl border border-surface-100 bg-white card-hover group animate-fade-up" style={{ animationDelay: `${i * 0.1}s`, opacity: 1 }}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: f.color + '15' }}>
                  <f.icon className="w-6 h-6" style={{ color: f.color }} />
                </div>
                <h3 className="font-display font-bold text-surface-900 text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-surface-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tests covered */}
      <section className="py-20 bg-surface-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-surface-900 mb-4">
              Covers <span className="gradient-text">150+ Biomarkers</span>
            </h2>
            <p className="text-surface-500">Including all common blood, metabolic, vitamin, and organ function tests</p>
          </div>
          <div className="flex flex-wrap gap-2.5 justify-center">
            {TESTS.map(test => (
              <span key={test} className="px-4 py-2 bg-white rounded-full text-sm font-medium text-surface-700 border border-surface-200 hover:border-primary-300 hover:text-primary-700 transition-colors cursor-default">
                {test}
              </span>
            ))}
            <span className="px-4 py-2 bg-primary-600 rounded-full text-sm font-medium text-white">
              +120 more →
            </span>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-surface-900 mb-4">How It Works</h2>
            <p className="text-surface-500 text-lg">Three simple steps to understand your health</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', icon: Upload, title: 'Upload Your Report', desc: 'Upload a PDF, image, or manually enter your lab values. We support all formats from major labs.' },
              { step: '02', icon: Brain, title: 'AI Analysis', desc: 'Our AI analyzes every marker against medical reference ranges and generates personalized explanations.' },
              { step: '03', icon: CheckCircle, title: 'Get Insights', desc: 'Receive your health score, plain-language explanations, and actionable recommendations.' },
            ].map((item, i) => (
              <div key={item.step} className="text-center relative">
                {i < 2 && (
                  <div className="hidden md:block absolute top-12 left-full w-8 -translate-x-4 z-10">
                    <ChevronRight className="w-8 h-8 text-surface-300" />
                  </div>
                )}
                <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <item.icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-5xl font-display font-bold text-surface-100 -mb-8 select-none">{item.step}</div>
                <h3 className="text-xl font-display font-bold text-surface-900 mb-3 relative z-10">{item.title}</h3>
                <p className="text-surface-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-surface-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-display font-bold text-surface-900 mb-4">Trusted by Patients & Doctors</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="bg-white p-6 rounded-2xl border border-surface-100 shadow-sm card-hover">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-surface-600 leading-relaxed mb-5 text-sm">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-surface-900 text-sm">{t.name}</p>
                    <p className="text-xs text-surface-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-display font-bold text-white mb-4">
            Start Understanding Your Health Today
          </h2>
          <p className="text-primary-200 text-lg mb-8">
            Join 45,000+ people who use AI Lab Explainer to understand their health data.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/auth?mode=signup" className="btn bg-white text-primary-700 hover:bg-primary-50 px-8 py-3 text-base font-semibold">
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/pricing" className="btn bg-primary-700/50 text-white border border-primary-500 hover:bg-primary-700 px-8 py-3 text-base">
              View Plans
            </Link>
          </div>
          <p className="text-primary-300 text-sm mt-4">Free plan includes 3 reports/month · No credit card required</p>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <div className="medical-disclaimer px-4 py-5">
        <div className="max-w-7xl mx-auto flex items-start gap-3">
          <Shield className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-amber-800">
            <strong>Important Medical Disclaimer:</strong> AI Lab Result Explainer provides educational information only and is NOT a substitute for professional medical advice, diagnosis, or treatment. The AI-generated content is for informational purposes. Always consult your physician or qualified healthcare provider regarding your lab results and health decisions. Do not disregard professional medical advice based on information from this platform.
          </p>
        </div>
      </div>
    </Layout>
  );
}
