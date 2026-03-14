import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Smartphone,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Support Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-400">
              Support
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/help"
                  className="hover:text-blue-300 transition-colors"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  className="hover:text-blue-300 transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="/tickets"
                  className="hover:text-blue-300 transition-colors"
                >
                  Submit a Ticket
                </a>
              </li>
              <li>
                <a
                  href="/status"
                  className="hover:text-blue-300 transition-colors"
                >
                  System Status
                </a>
              </li>
            </ul>
          </div>

          {/* Call Center Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-400">
              Call Center
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-2 text-blue-300" />
                <a
                  href="tel:+998781234567"
                  className="hover:text-blue-300 transition-colors"
                >
                  +998 78 123 45 67
                </a>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-2 text-blue-300" />
                <a
                  href="tel:+998901234567"
                  className="hover:text-blue-300 transition-colors"
                >
                  +998 90 123 45 67
                </a>
              </li>
              <li className="flex items-center">
                <Clock className="h-5 w-5 mr-2 text-blue-300" />
                <span>Mon-Fri: 9:00 AM - 6:00 PM</span>
              </li>
              <li className="flex items-center">
                <Clock className="h-5 w-5 mr-2 text-blue-300" />
                <span>Sat: 10:00 AM - 2:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Contacts Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-400">
              Contacts
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Mail className="h-5 w-5 mr-2 mt-0.5 text-blue-300" />
                <a
                  href="mailto:info@company.com"
                  className="hover:text-blue-300 transition-colors"
                >
                  info@company.com
                </a>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 mt-0.5 text-blue-300" />
                <span>Tashkent, Uzbekistan</span>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 mt-0.5 text-blue-300" />
                <span>123 Business Street</span>
              </li>
            </ul>
          </div>

          {/* Follow Us & App Download Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-blue-400">
              Connect With Us
            </h3>

            {/* Social Links */}
            <div className="mb-6">
              <h4 className="font-medium mb-2">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-blue-300 transition-colors">
                  <Facebook className="h-6 w-6" />
                </a>
                <a href="#" className="hover:text-blue-300 transition-colors">
                  <Instagram className="h-6 w-6" />
                </a>
                <a href="#" className="hover:text-blue-300 transition-colors">
                  <Linkedin className="h-6 w-6" />
                </a>
                <a href="#" className="hover:text-blue-300 transition-colors">
                  <Smartphone className="h-6 w-6" />
                </a>
              </div>
            </div>

            {/* App Download */}
            <div>
              <h4 className="font-medium mb-2">Download Our App</h4>
              <div className="flex flex-col space-y-2">
                <button className="bg-gray-800 hover:bg-gray-700 py-2 px-4 rounded-md transition-colors flex items-center justify-center">
                  <span>App Store</span>
                </button>
                <button className="bg-gray-800 hover:bg-gray-700 py-2 px-4 rounded-md transition-colors flex items-center justify-center">
                  <span>Google Play</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Company Name. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a
              href="/privacy"
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="/cookies"
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
