import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-xl font-semibold text-yellow-500 mb-3">
            The Kingdom Pentecostal Church
          </h3>
          <p className="text-sm">
            A place of faith, love, and community — uniting people under God’s
            word and presence.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-yellow-500 mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>About</li>
            <li>Ministries</li>
            <li>Events</li>
            <li>Give</li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-yellow-500 mb-3">
            Connect With Us
          </h4>
          <div className="flex space-x-4 text-2xl">
            <FaFacebookF className="hover:text-yellow-500 cursor-pointer" />
            <FaInstagram className="hover:text-yellow-500 cursor-pointer" />
            <FaTwitter className="hover:text-yellow-500 cursor-pointer" />
          </div>
          <p className="text-sm mt-4">
            📍 Karachi, Pakistan  
            <br />
            📞 +92 300 1234567  
            <br />
            ✉️ info@kingdomchurch.org
          </p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm">
        © 2025 The Kingdom Pentecostal Church. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
