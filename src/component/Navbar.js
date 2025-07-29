// src/components/Navbar.jsx
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-[#7338ad] text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Smart Grade</h1>
        <div className="space-x-4">
          <Link to="/" className="hover:text-gray-200">Home</Link>
          <Link to="/about" className="hover:text-gray-200">About</Link>
          <Link to="/contact" className="hover:text-gray-200">Contact</Link>
          <Link to="/dashboard" className="hover:text-gray-200">Dashboard</Link>
        </div>
          <div className="space-x-2">
            <Link 
              to="/login" 
              className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-100"
            >
              Sign In
            </Link>
            <Link 
              to="/register" 
              className="bg-yellow-400 text-blue-900 px-3 py-1 rounded hover:bg-yellow-300"
            >
              Sign Up
            </Link>
          </div>
      </div>
    </nav>
  );
};

export default Navbar;
