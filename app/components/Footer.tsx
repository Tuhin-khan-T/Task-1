import { FaFacebookF, FaLinkedinIn, FaTwitter, FaInstagram } from "react-icons/fa";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-white mt-20 py-10 px-6">
      <div className=" max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo + Social */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-[#000000]">Business Logo</h2>
          <div className="flex space-x-4">
            <a href="#" className="text-[#000000] hover:text-[#cbd811]">
              <FaFacebookF size={20} />
            </a>
            <a href="#" className="text-[#000000] hover:text-[#cbd811]">
              <FaLinkedinIn size={20} />
            </a>
            <a href="#" className="text-[#000000] hover:text-[#cbd811]">
              <FaTwitter size={20} />
            </a>
            <a href="#" className="text-[#000000] hover:text-[#cbd811]">
              <FaInstagram size={20} />
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold mb-4 text-[#000000]">Our Services</h3>
          <ul className="space-y-2 text-gray-700">
            <li><a href="#">Plumbing</a></li>
            <li><a href="#">Drainage</a></li>
            <li><a href="#">Bathrooms</a></li>
            <li><a href="#">Commercial</a></li>
          </ul>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold mb-4 text-[#000000]">Useful Links</h3>
          <ul className="space-y-2 text-gray-700">
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Updates</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Rates</a></li>
            <li><a href="#">Customer Services</a></li>
            <li><a href="#">Locations</a></li>
            <li><a href="#">Sitemap</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div >
          <h3 className="font-semibold mb-4 text-[#000000]">Contact Info</h3>
          <ul className="space-y-4 text-gray-700 ">
            <li className="flex items-start space-x-2">
              <FiMapPin className="mt-1" />
              <span>1 Sail Street, London, SE11 6NQ</span>
            </li>
            <li className="flex items-start space-x-2">
              <FiMail className="mt-1" />
              <span>enquiries@PlumbingPros.com</span>
            </li>
            <li className="flex items-start space-x-2">
              <FiPhone className="mt-1" />
              <span>020 4527 6474</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className=" flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 lg:p-20  pt-6">
        <p>© Plumbing Pros. All Rights Reserved</p>
        <p>Website by IH Adventure And Creative</p>
      </div>
    </footer>
  );
}
