import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <Link to="/" className="text-2xl font-bold text-yellow-600">
        The Kingdom Pentecostal Church
      </Link>
      <div className="space-x-6 text-gray-700 font-medium">
        <Link to="/" className="hover:text-yellow-600 transition">Home</Link>
        <Link to="/about" className="hover:text-yellow-600 transition">About</Link>
        <Link to="/ministries" className="hover:text-yellow-600 transition">Ministries</Link>
        <Link to="/events" className="hover:text-yellow-600 transition">Events</Link>
        <Link to="/contact" className="hover:text-yellow-600 transition">Contact</Link>
        <Link
          to="/give"
          className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg transition"
        >
          Give
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
