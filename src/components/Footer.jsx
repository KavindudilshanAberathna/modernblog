import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-bold tracking-tight">
              Modern<span className="text-blue-500">Blog</span>
            </Link>
            <p className="mt-4 text-slate-400 leading-relaxed">
              Sharing insights, tutorials, and the latest trends in technology and lifestyle. Your go-to source for modern knowledge.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><Link to="/" className="hover:text-white transition">Home</Link></li>
              <li><Link to="/articles" className="hover:text-white transition">Articles</Link></li>
              <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Categories</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-white transition">Technology</a></li>
              <li><a href="#" className="hover:text-white transition">Web Development</a></li>
              <li><a href="#" className="hover:text-white transition">Lifestyle</a></li>
              <li><a href="#" className="hover:text-white transition">Gadgets</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter/Follow Us */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Follow Us</h4>
            <div className="flex gap-4">
              {/* Social Media Icons (Placeholders) */}
              {/* Facebook */}
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#1877F2] transition-all duration-300 transform hover:-translate-y-1">
                <FaFacebookF size={18} />
              </a>

              {/* X (Twitter) */}
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-black border hover:border-slate-700 transition-all duration-300 transform hover:-translate-y-1">
                <FaXTwitter size={18} />
              </a>

              {/* Instagram */}
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] transition-all duration-300 transform hover:-translate-y-1">
                <FaInstagram size={20} />
              </a>

              {/* YouTube */}
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#FF0000] transition-all duration-300 transform hover:-translate-y-1">
                <FaYoutube size={20} />
              </a>

            </div>
            <p className="mt-6 text-sm text-slate-400">Stay updated with our latest news.</p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} ModernBlog. All rights reserved. Designed for Excellence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;