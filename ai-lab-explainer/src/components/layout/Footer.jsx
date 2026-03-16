import { Link } from 'react-router-dom';
import { Activity, Heart, Mail, Twitter, Github, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface-900 text-surface-300">
      {/* Medical Disclaimer */}
      <div className="bg-amber-900/30 border-b border-amber-700/30">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-start gap-3">
          <Shield className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-amber-200/80">
            <strong className="text-amber-300">Medical Disclaimer:</strong> AI Lab Result Explainer provides informational analysis only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider before making medical decisions.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <Activity className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-white">AI Lab Explainer</span>
            </Link>
            <p className="text-sm text-surface-400 leading-relaxed mb-4">
              Understand your lab results with AI-powered insights. Fast, accurate, and easy to understand.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-8 h-8 rounded-lg bg-surface-800 flex items-center justify-center hover:bg-surface-700 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-surface-800 flex items-center justify-center hover:bg-surface-700 transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="/contact" className="w-8 h-8 rounded-lg bg-surface-800 flex items-center justify-center hover:bg-surface-700 transition-colors">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Product</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Features', to: '/#features' },
                { label: 'Pricing', to: '/pricing' },
                { label: 'Dashboard', to: '/dashboard' },
                { label: 'Upload Report', to: '/upload' },
                { label: 'Report History', to: '/history' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-surface-400 hover:text-white transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Terms of Service', to: '/terms' },
                { label: 'Privacy Policy', to: '/privacy' },
                { label: 'Refund Policy', to: '/refund' },
                { label: 'HIPAA Compliance', to: '/privacy#hipaa' },
                { label: 'Cookie Policy', to: '/privacy#cookies' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-surface-400 hover:text-white transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Support</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Contact Us', to: '/contact' },
                { label: 'Help Center', to: '/contact' },
                { label: 'Status Page', to: '/contact' },
                { label: 'API Documentation', to: '/contact' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-surface-400 hover:text-white transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 p-3 bg-surface-800 rounded-xl">
              <p className="text-xs text-surface-400 mb-1">Need help?</p>
              <a href="mailto:support@ailabexplainer.com" className="text-sm text-primary-400 hover:text-primary-300 font-medium transition-colors">
                support@ailabexplainer.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-surface-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-surface-500">
            © {new Date().getFullYear()} AI Lab Explainer. All rights reserved.
          </p>
          <p className="text-sm text-surface-500 flex items-center gap-1.5">
            Made with <Heart className="w-3.5 h-3.5 text-red-400" /> for better health outcomes
          </p>
        </div>
      </div>
    </footer>
  );
}
