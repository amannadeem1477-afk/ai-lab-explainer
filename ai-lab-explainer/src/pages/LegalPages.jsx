import Layout from '../components/layout/Layout';
import { Shield, FileText, RefreshCw, Mail, Phone, MapPin, Send, Clock } from 'lucide-react';
import { useState } from 'react';

function LegalPage({ icon: Icon, title, lastUpdated, children }) {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <h1 className="text-3xl font-display font-bold text-surface-900">{title}</h1>
            <p className="text-sm text-surface-400">Last updated: {lastUpdated}</p>
          </div>
        </div>

        <div className="medical-disclaimer rounded-xl p-4 my-6">
          <p className="text-sm text-amber-800">
            <strong>Medical Disclaimer:</strong> AI Lab Explainer provides informational analysis only. Not a substitute for professional medical advice. Always consult your healthcare provider.
          </p>
        </div>

        <div className="prose prose-sm max-w-none">
          {children}
        </div>
      </div>
    </Layout>
  );
}

function Section({ title, children }) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-display font-bold text-surface-900 mb-3 border-b border-surface-100 pb-2">{title}</h2>
      <div className="text-surface-600 leading-relaxed space-y-3 text-sm">{children}</div>
    </div>
  );
}

export function Terms() {
  return (
    <LegalPage icon={FileText} title="Terms of Service" lastUpdated="January 1, 2025">
      <Section title="1. Acceptance of Terms">
        <p>By accessing or using AI Lab Result Explainer ("the Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service.</p>
      </Section>
      <Section title="2. Medical Disclaimer">
        <p>AI Lab Result Explainer provides educational and informational content only. The Service is NOT a medical device, and the information provided does not constitute medical advice, diagnosis, or treatment.</p>
        <p>Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay seeking it because of information provided by this Service.</p>
      </Section>
      <Section title="3. User Accounts">
        <p>You must provide accurate information when creating an account. You are responsible for maintaining the security of your account credentials. Notify us immediately of any unauthorized use of your account.</p>
        <p>We reserve the right to terminate accounts that violate these terms or engage in abusive behavior.</p>
      </Section>
      <Section title="4. Subscription Plans">
        <p>We offer Free, Pro ($9/month), and Doctor ($29/month) subscription plans. Paid plans are billed through Paddle, our payment processor. Prices may change with 30 days notice.</p>
        <p>The Free plan includes 3 reports per month. Paid plans include unlimited reports and additional features as described on our Pricing page.</p>
      </Section>
      <Section title="5. Prohibited Uses">
        <p>You may not use the Service to: (a) provide medical advice to others; (b) create false or misleading health information; (c) violate any applicable laws or regulations; (d) infringe on intellectual property rights; (e) attempt to breach security measures.</p>
      </Section>
      <Section title="6. Intellectual Property">
        <p>All content, features, and functionality of the Service are owned by AI Lab Explainer and are protected by copyright, trademark, and other intellectual property laws.</p>
      </Section>
      <Section title="7. Limitation of Liability">
        <p>To the maximum extent permitted by law, AI Lab Explainer shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service or reliance on AI-generated health information.</p>
      </Section>
      <Section title="8. Contact">
        <p>Questions about these Terms? Contact us at <a href="mailto:legal@ailabexplainer.com" className="text-primary-600 hover:underline">legal@ailabexplainer.com</a>.</p>
      </Section>
    </LegalPage>
  );
}

export function Privacy() {
  return (
    <LegalPage icon={Shield} title="Privacy Policy" lastUpdated="January 1, 2025">
      <Section title="1. Information We Collect">
        <p>We collect information you provide directly: account registration data (name, email), lab report files you upload, and manually entered health values. We also collect usage data, device information, and cookies for service improvement.</p>
      </Section>
      <Section title="2. How We Use Your Information">
        <p>We use your data to: provide AI-powered lab analysis, maintain your report history, improve our AI models (in anonymized form), communicate with you about your account, and process payments.</p>
        <p>We never sell your personal health information to third parties.</p>
      </Section>
      <Section title="3. Data Security">
        <p>All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We employ industry-standard security measures including regular security audits, access controls, and monitoring.</p>
      </Section>
      <Section title="4. HIPAA Compliance" id="hipaa">
        <p>AI Lab Explainer is designed with HIPAA principles in mind. While we strive to protect your health information, please note that our service is not a covered entity under HIPAA. We treat all health data with the highest level of care and confidentiality.</p>
      </Section>
      <Section title="5. Data Retention">
        <p>We retain your account data and reports while your account is active. You can delete individual reports or your entire account at any time. Upon account deletion, all personal data is permanently removed within 30 days.</p>
      </Section>
      <Section title="6. Cookies" id="cookies">
        <p>We use essential cookies for authentication and session management, and analytics cookies (with your consent) to improve our service. You can control cookie preferences in your browser settings.</p>
      </Section>
      <Section title="7. Third-Party Services">
        <p>We use Supabase for database storage, Paddle for payment processing, and Claude AI (Anthropic) for report analysis. Each provider has their own privacy policy governing their data handling.</p>
      </Section>
      <Section title="8. Your Rights">
        <p>You have the right to: access your personal data, correct inaccuracies, request deletion, data portability, and opt out of marketing communications. Contact privacy@ailabexplainer.com to exercise these rights.</p>
      </Section>
    </LegalPage>
  );
}

export function Refund() {
  return (
    <LegalPage icon={RefreshCw} title="Refund Policy" lastUpdated="January 1, 2025">
      <Section title="14-Day Money-Back Guarantee">
        <p>We want you to be completely satisfied with AI Lab Explainer. If you're not happy with your Pro or Doctor subscription within 14 days of your first payment, we'll give you a full refund — no questions asked.</p>
      </Section>
      <Section title="How to Request a Refund">
        <p>To request a refund within the 14-day window:</p>
        <ol className="list-decimal ml-4 space-y-1">
          <li>Email refunds@ailabexplainer.com with your account email and order number</li>
          <li>Or contact us via the Contact page</li>
          <li>Include "Refund Request" in the subject line</li>
        </ol>
        <p>We process refund requests within 3–5 business days. Refunds are issued to the original payment method.</p>
      </Section>
      <Section title="After the 14-Day Period">
        <p>After the 14-day period, we generally do not offer refunds for the current billing period. However, we evaluate refund requests on a case-by-case basis, particularly for technical issues on our end.</p>
      </Section>
      <Section title="Cancellations">
        <p>You may cancel your subscription at any time from your account settings. Upon cancellation, you retain access to paid features until the end of your current billing period. We do not provide partial-month refunds for cancellations.</p>
      </Section>
      <Section title="Exceptional Circumstances">
        <p>We may offer refunds outside the standard policy for: prolonged service outages, billing errors, or other issues caused by us. Contact us and we'll work to make it right.</p>
      </Section>
    </LegalPage>
  );
}

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setSent(true);
    setLoading(false);
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold text-surface-900 mb-3">Contact Us</h1>
          <p className="text-surface-500 text-lg">We're here to help. Reach out anytime.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Contact info */}
          <div className="space-y-5">
            {[
              { icon: Mail, title: 'Email', value: 'support@ailabexplainer.com', href: 'mailto:support@ailabexplainer.com' },
              { icon: Clock, title: 'Response Time', value: 'Within 24 hours', href: null },
              { icon: MapPin, title: 'Company', value: 'AI Lab Explainer Inc.', href: null },
            ].map(item => (
              <div key={item.title} className="bg-white rounded-2xl border border-surface-100 shadow-sm p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-primary-100 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-primary-600" />
                  </div>
                  <span className="font-semibold text-surface-900 text-sm">{item.title}</span>
                </div>
                {item.href ? (
                  <a href={item.href} className="text-sm text-primary-600 hover:underline">{item.value}</a>
                ) : (
                  <p className="text-sm text-surface-600">{item.value}</p>
                )}
              </div>
            ))}

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <p className="text-sm font-semibold text-amber-800 mb-1">Medical Emergency?</p>
              <p className="text-xs text-amber-700">For urgent medical concerns, call emergency services (911) or contact your healthcare provider directly. Do not rely on this platform for emergencies.</p>
            </div>
          </div>

          {/* Contact form */}
          <div className="md:col-span-2 bg-white rounded-2xl border border-surface-100 shadow-sm p-7">
            {sent ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-display font-bold text-surface-900 mb-2">Message Sent!</h3>
                <p className="text-surface-500 text-sm">We'll get back to you within 24 hours.</p>
                <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }} className="btn btn-outline mt-6 text-sm">
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-xl font-display font-bold text-surface-900 mb-4">Send a Message</h2>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Name</label>
                    <input
                      value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                      required placeholder="Your name"
                      className="w-full px-4 py-2.5 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">Email</label>
                    <input
                      type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                      required placeholder="you@example.com"
                      className="w-full px-4 py-2.5 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">Subject</label>
                  <select
                    value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}
                    required
                    className="w-full px-4 py-2.5 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                  >
                    <option value="">Select a topic</option>
                    <option>General Question</option>
                    <option>Billing / Subscription</option>
                    <option>Technical Issue</option>
                    <option>Refund Request</option>
                    <option>Medical Question</option>
                    <option>Feature Request</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">Message</label>
                  <textarea
                    value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                    required rows={5} placeholder="Describe your question or issue in detail..."
                    className="w-full px-4 py-2.5 border border-surface-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 resize-none"
                  />
                </div>

                <button type="submit" disabled={loading} className="btn btn-primary w-full py-3">
                  {loading ? 'Sending...' : <><Send className="w-4 h-4" /> Send Message</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
