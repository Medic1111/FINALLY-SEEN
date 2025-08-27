import React from "react";
import { loggedOutLinks, loggedInLinks } from "./navLinks";
import { useAuth } from "../feature/auth/AuthContext";

const Nav: React.FC = () => {
  const { isAuth } = useAuth();

  const links = isAuth ? loggedInLinks : loggedOutLinks;

  return (
    <nav className="flex items-center justify-between p-4 bg-gray-800 text-white">
      <h1 className="text-xl font-bold">FINALLY-SEEN</h1>
      <ul className="flex gap-6">
        {links.map((link) => (
          <li key={link.path}>
            <a href={link.path} className="hover:text-blue-400">
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;
