import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="w-full relative z-[100]">
      <div className="max-w-7xl mx-auto p-6 md:px-20 md:py-8">
        {/* Overlay - Z-index below the menu and header */}
        {isMenuOpen && (
          <div
            className="fixed inset-0 z-[60] bg-black/20 backdrop-blur-sm"
            onClick={closeMenu}
          />
        )}

        <nav className="flex justify-between items-center">
          {/* LOGO: Added z-[110] to stay above the mobile menu */}
          <div className="flex items-center gap-2 z-[110] cursor-pointer">
            <img src="/logo.png" alt="Logo" className="w-8 h-8" />
            <span className="font-bold text-lg text-[#48423e]">
              /Sales@agent.ai
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-8 font-medium items-center text-gray-600">
            {["Product", "Solutions", "Pricing", "Developers"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-black"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button className="font-semibold text-gray-700">Log in</button>
            <button className="hidden md:block bg-[#171815] rounded-full text-[#abaaa6] py-2.5 px-6">
              Get it Now
            </button>
          </div>

          {/* TOGGLE BUTTON: Added z-[110] to stay above the sliding menu */}
          <button
            className="md:hidden p-2 focus:outline-none z-[110]"
            onClick={toggleMenu}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>

          {/* MOBILE MENU: Set to z-[100] */}
          <div
            className={`
            md:hidden fixed top-0 left-0 right-0 bg-[#e9e3d4] shadow-2xl p-8 pt-32 z-[100]
            transition-all duration-300 ease-in-out transform
            ${isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
          `}
          >
            <div className="flex flex-col gap-8 font-bold items-center text-xl">
              {["Product", "Solutions", "Pricing", "Developers"].map((item) => (
                <a
                  key={item}
                  href="#"
                  onClick={closeMenu}
                  className="w-full text-center"
                >
                  {item}
                </a>
              ))}
              <button className="bg-[#171815] rounded-full text-[#abaaa6] py-4 px-6 w-full mt-4">
                Get it Now - it's Free
              </button>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Navbar;
