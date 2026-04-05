import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion'; // Animation සඳහා

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Menu එක ක්ලික් කළාම ඉබේම වැහෙන්න මේ function එක පාවිච්චි කරන්න පුළුවන්
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-extrabold tracking-tight text-slate-900">
              Modern<span className="text-blue-600">Blog</span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">Home</Link>
            <Link to="/articles" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">Articles</Link>
            <Link to="/about" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">About</Link>
            <Link to="/contact" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">Contact</Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-slate-600 p-2 outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* --- Mobile Menu (Dropdown Overlay) --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            /* මෙතන තමයි වැදගත්ම කොටස: absolute සහ top-20 */
            className="absolute top-20 left-0 w-full bg-white border-b shadow-2xl md:hidden z-40"
          >
            <div className="px-4 pt-4 pb-8 space-y-4">
              <Link to="/" onClick={toggleMenu} className="block text-lg font-semibold text-slate-700 hover:text-blue-600 p-2">Home</Link>
              <Link to="/articles" onClick={toggleMenu} className="block text-lg font-semibold text-slate-700 hover:text-blue-600 p-2">Articles</Link>
              <Link to="/about" onClick={toggleMenu} className="block text-lg font-semibold text-slate-700 hover:text-blue-600 p-2">About</Link>
              <Link to="/contact" onClick={toggleMenu} className="block text-lg font-semibold text-slate-700 hover:text-blue-600 p-2">Contact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;