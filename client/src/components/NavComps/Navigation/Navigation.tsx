import { useContext } from "react";
import { AuthCtx } from "../../../features/auth-ctx";
import { UiCtx } from "../../../features/ui-ctx";
import ButtonBox from "../ButtonBox/ButtonBox";
import Hamburger from "../Hamburger/Hamburger";

// Navigation items for logged-out users
const LOGGED_OUT_ITEMS = [
  {
    label: "Github",
    url: "https://github.com/Medic1111/FINALLY-SEEN",
    external: true,
  },
  {
    label: "Who",
    url: "#who",
    external: false,
  },
  {
    label: "Why",
    url: "#why",
    external: false,
  },
  {
    label: "Collab",
    url: "https://github.com/Medic1111/FINALLY-SEEN/blob/main/CONTRIBUTING.md",
    external: true,
  },
];

// Navigation items for logged-in users
const LOGGED_IN_ITEMS = [
  {
    label: "Top",
    icon: "keyboard_double_arrow_up",
    url: "https://github.com/Medic1111/FINALLY-SEEN",
    external: true,
  },
  {
    label: "Latest",
    icon: "fiber_new",
    url: "https://github.com/Medic1111/FINALLY-SEEN",
    external: true,
  },
  {
    label: "Logout",
    icon: "logout",
    url: "https://github.com/Medic1111/FINALLY-SEEN",
    external: true,
  },
];

interface NavigationProps {
  variant?: "header" | "footer" | "mobile";
  onItemClick?: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ 
  variant = "header", 
  onItemClick 
}) => {
  const authMgr = useContext(AuthCtx);
  const uiMgr = useContext(UiCtx);
  
  const isLoggedIn = authMgr.isAuth;
  const items = isLoggedIn ? LOGGED_IN_ITEMS : LOGGED_OUT_ITEMS;
  
  // Footer nav always shows logged-out content
  const displayItems = variant === "footer" ? LOGGED_OUT_ITEMS : items;
  
  const handleItemClick = () => {
    if (onItemClick) {
      onItemClick();
    }
    // Close mobile nav when item is clicked
    if (variant === "mobile") {
      uiMgr.setShowMobileNav(false);
    }
  };

  const renderNavItem = (item: any) => {
    const commonClasses = variant === "footer" 
      ? "text-gray-700 transition hover:text-gray-700/75"
      : "px-6 py-3";
    
    if (isLoggedIn && item.icon) {
      // Logged-in user with icon
      return (
        <li key={item.label}>
          <a 
            href={item.url} 
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            className={commonClasses}
            onClick={handleItemClick}
          >
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">{item.icon}</span>
              <span>{item.label}</span>
            </span>
          </a>
        </li>
      );
    } else {
      // Logged-out user or footer nav
      return (
        <li key={item.label}>
          <a 
            href={item.url} 
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            className={commonClasses}
            onClick={handleItemClick}
          >
            {item.label}
          </a>
        </li>
      );
    }
  };

  if (variant === "footer") {
    return (
      <nav aria-label="Footer Nav" className="mt-12">
        <ul className="flex flex-wrap justify-center gap-6 md:gap-8 lg:gap-12">
          {displayItems.map(renderNavItem)}
        </ul>
      </nav>
    );
  }

  if (variant === "mobile") {
    return (
      <nav className="flex flex-col divide-y divide-gray-200 border-t border-b border-gray-200 text-sm font-medium text-gray-500">
        {displayItems.map(renderNavItem)}
      </nav>
    );
  }

  // Header navigation
  return (
    <div className="md:flex md:items-center md:gap-12">
      <nav aria-label="Site Nav" className="hidden md:block">
        <ul className="flex items-center gap-6 text-sm">
          {displayItems.map(renderNavItem)}
        </ul>
      </nav>

      <div className="flex items-center gap-4">
        {!uiMgr.showMobileNav && !isLoggedIn && <ButtonBox />}
        <Hamburger />
      </div>
    </div>
  );
};

export default Navigation;
