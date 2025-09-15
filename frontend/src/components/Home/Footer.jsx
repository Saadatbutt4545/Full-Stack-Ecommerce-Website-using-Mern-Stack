import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer>
      <div className="container mx-auto px-4 flex flex-col items-center py-8">
        <div>
          <h3 className="text-4xl font-semibold">SHOP</h3>
        </div>
        <div className="my-4">
          <ul className="flex items-center gap-4 font-medium text-md flex-wrap justify-center">
            <li className="hover:underline cursor-pointer">
              <Link to="/company">Company</Link>
            </li>
            <li className="hover:underline cursor-pointer">
              <Link to="/contact">Contact</Link>
            </li>
            <li className="hover:underline cursor-pointer">
              <Link to="/careers">Careers</Link>
            </li>
            <li className="hover:underline cursor-pointer">
              <Link to="/socialimpact">Social Impact</Link>
            </li>
            <li className="hover:underline cursor-pointer">
              <Link to="/press">Press</Link>
            </li>
            <li className="hover:underline cursor-pointer">
              <Link to="/legal">Legal</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
