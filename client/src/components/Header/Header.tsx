import { useContext } from "react";
import Navigation from "../NavComps/Navigation/Navigation";
import MobileNavigation from "../NavComps/MobileNavigation/MobileNavigation";
import { UiCtx } from "../../features/ui-ctx";

const Header: React.FC = () => {
  const uiMgr = useContext(UiCtx);

  return (
    <header aria-label="Site Header" className="bg-white">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <h1 className="text-teal-600 text-3xl">FS</h1>
          <Navigation />
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
};

export default Header;
