import { Mail } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Product */}
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-white">Features</a></li>
              <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
              <li><a href="#docs" className="hover:text-white">Documentation</a></li>
              <li><a href="#api" className="hover:text-white">API Reference</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-white">About Us</a></li>
              <li><a href="#blog" className="hover:text-white">Blog</a></li>
              <li><a href="#careers" className="hover:text-white">Careers</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#tutorial" className="hover:text-white">Tutorial</a></li>
              <li><a href="#faq" className="hover:text-white">FAQ</a></li>
              <li><a href="#support" className="hover:text-white">Support</a></li>
              <li><a href="#community" className="hover:text-white">Community</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#privacy" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-white">Terms of Service</a></li>
              <li><a href="#cookies" className="hover:text-white">Cookie Policy</a></li>
              <li><a href="#status" className="hover:text-white">Status Page</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          {/* Left */}
          <div className="flex items-center gap-2 text-white font-semibold mb-4 md:mb-0">
            <div className="w-6 h-6 bg-blue-600 rounded">
              <span className="text-white text-xs font-bold flex items-center justify-center h-full">DV</span>
            </div>
            DataVault © {currentYear}
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            <a href="mailto:support@datavault.dev" className="flex items-center gap-2 hover:text-white">
              <Mail size={18} />
              <span className="text-sm">support@datavault.dev</span>
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 pt-8 border-t border-gray-800 text-xs text-gray-400">
          <p>
            ⚠️ <strong>Legal Notice:</strong> DataVault is for personal and educational use only. Some websites have Terms of Service restrictions on automated scraping. Always check robots.txt and respect rate limits. The use of VPN/proxies may be in a legal gray area. Users assume all responsibility for compliance with applicable laws.
          </p>
        </div>
      </div>
    </footer>
  );
};
