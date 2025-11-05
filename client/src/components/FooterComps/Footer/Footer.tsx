import FooterIcons from "../FooterIcons/FooterIcons";
import FooterNav from "../FooterNav/FooterNav";

const Footer: React.FC = () => {
  return (
    <footer aria-label="Site Footer" className="bg-gradient-to-b from-gray-50 to-teal-500 border border-teal-500">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 ">
        {/* Logo with enhanced interaction */}
        <div className="flex justify-center ">
          <div 
            className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="text-teal-500 font-bold text-2xl">FS</span>
          </div>
        </div>

        {/* Description with better typography */}
        <p className="mx-auto mt-8 max-w-md text-center leading-relaxed text-gray-600 text-lg">
          This is an open-source project with a MIT license and its purpose is
          to promote contributions from developers at all levels.
        </p>

        {/* Copyright with subtle styling */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 font-medium">
            Medic1111 {new Date().getFullYear()} • Open Source Love
          </p>
        </div>

        {/* Navigation and Icons */}
        <div className="mt-8">
          <FooterNav />
          <FooterIcons />
        </div>

        {/* Subtle decorative element */}
        <div className="flex justify-center space-x-1 mt-8 opacity-40">
          <div className="w-1 h-1 bg-teal-400 rounded-full"></div>
          <div className="w-1 h-1 bg-teal-400 rounded-full"></div>
          <div className="w-1 h-1 bg-teal-400 rounded-full"></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;