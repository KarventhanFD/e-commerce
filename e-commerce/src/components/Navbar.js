import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { 
  ShoppingCartIcon, 
  Bars3Icon, 
  XMarkIcon 
} from "@heroicons/react/24/outline";

const Navbar = ({ cart }) => {
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const moveTo = () => {
    navigate("/")
  }

  return (
    <nav className="bg-[#1E293B] shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and brand */}
          <div className="flex-shrink-0 flex items-center">
            <Link 
              to="/home" 
              className="flex items-center text-xl font-bold text-gray-800 hover:text-orange-500 transition-colors"
            >
              <div className="bg-[#FBBF24] text-white p-2 rounded-md mr-2">
                <span className="font-bold">U</span>
              </div>
              <span className="text-[#FBBF24]">UrbanAura</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/home" 
              className="text-[#FACC15] hover:text-[#FBBF24] px-3 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Home
            </Link>
          
                  <Link 
                    to="/cart" 
                    className="relative text-[#FACC15] hover:text-[#FBBF24] p-2 rounded-md transition-colors"
                  >
                    <ShoppingCartIcon className="w-6 h-6" />
                    {cart.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs h-5 w-5 flex items-center justify-center rounded-full">
                      {cart.length}
                    </span>
                    )}
                  </Link>

                  <Link 
                    to="/profile" 
                    className="text-[#FACC15] hover:text-[#FBBF24] px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Profile
                  </Link>

                  {/* User profile/action */}
                  <button className="bg-[#FBBF24] hover:bg-[#FACC15] text-white px-4 py-2 rounded-md text-sm font-medium transition-colors" onClick={moveTo}>
                    Log out
                  </button>
                  </div>

                  {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <Link 
              to="/cart" 
              className="relative text-[#FACC15]  p-2 mr-2"
            >
              <ShoppingCartIcon className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs h-5 w-5 flex items-center justify-center rounded-full">
                  {cart.length}
                </span>
              )}
            </Link>
            
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-[#FACC15] hover:text-[#FBBF24] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#FBBF24]"
            >
              {isMenuOpen ? (
                <XMarkIcon className="block h-6 w-6" />
              ) : (
                <Bars3Icon className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-md">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link 
              to="/home" 
              className="text-gray-600 hover:text-orange-500 block px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            
            <div className="pt-4 pb-3 border-t border-gray-200">
              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-base font-medium transition-colors">
                Sign In
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;