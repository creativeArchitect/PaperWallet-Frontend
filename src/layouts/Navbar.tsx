import { Link } from "react-router-dom";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-3 left-1/2 -translate-x-1/2 w-[95%] md:w-[90%] backdrop-blur-lg border border-neutral-600 rounded-lg text-white z-50 shadow-lg bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center text-xl sm:text-2xl font-bold text-yellow-500">
            🧾Exam Sarthi
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-yellow-500 transition">Home</Link>
            <Link to="/all-papers" className="hover:text-yellow-500 transition">All Papers</Link>
            <Link to="/subject-notes" className="hover:text-yellow-500 transition" >Subject Notes</Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
              className="focus:outline-none"
            >
              {isOpen ? (
                <XMarkIcon className="h-6 w-6 text-white" />
              ) : (
                <Bars3Icon className="h-6 w-6 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out items-center ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-neutral-700/10 backdrop-blur-lg border-t border-white/20 px-4 py-4 space-y-3">
          <div className="flex flex-col items-center gap-4">
            <Link to="/" onClick={() => setIsOpen(false)} className="block hover:text-gray-200">
              Home
            </Link>
            <Link to="/all-papers" onClick={() => setIsOpen(false)} className="block hover:text-gray-200">
              All Papers
            </Link>
            <Link to="/subject-notes" onClick={() => setIsOpen(false)} className="hover:text-gray-200 transition">Notes</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
