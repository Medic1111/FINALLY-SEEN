import React from "react";
import { loggedOutLinks } from "./navLinks";

const FooterNav: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 p-6 mt-10">
      <ul className="flex justify-center gap-8">
        {loggedOutLinks.map((link) => (
          <li key={link.path}>
            <a href={link.path} className="hover:text-blue-400">
              {link.name}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-center mt-4 text-sm">
        © {new Date().getFullYear()} FINALLY-SEEN. All rights reserved.
      </p>
    </footer>
  );
};

export default FooterNav;
