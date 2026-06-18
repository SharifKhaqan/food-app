import { useState } from "react";

const navItems = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT US" },
  { id: "services", label: "SERVICES" },
  { id: "team", label: "TEAM" },
  { id: "reservation", label: "RESERVATION" }
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="relative w-full py-6 px-4 sm:px-8 flex items-center justify-between font-[Oswald] bg-gradient-to-r from-[#FFFFFF] to-[#F8E7E6] border-b border-gray-300 z-50">

      {/* Logo / Name */}
      <div>
        <h1 className="text-lg xs:text-2xl md:text-3xl font-normal whitespace-nowrap">
          Muhammad Sharif Khaqan
        </h1>
      </div>

      {/* Nav Menu */}
      <ul className="hidden lg:flex gap-8 text-lg">
        {navItems.map((item) => (
          <li
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="cursor-pointer hover:text-gray-500"
          >
            {item.label}
          </li>
        ))}
      </ul>

      {/* Button */}
      <button className="hidden lg:block border border-black rounded-full px-6 py-2 text-lg transition duration-300 hover:bg-black hover:text-white cursor-pointer">
        OUR MENU
      </button>

      {/* Hamburger Icon */}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="lg:hidden text-black focus:outline-none cursor-pointer"
        aria-label="Toggle Menu"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-gray-300 flex flex-col items-center py-6 gap-6 lg:hidden shadow-lg z-50">
          <ul className="flex flex-col items-center gap-4 text-lg w-full">
            {navItems.map((item) => (
              <li
                key={item.id}
                onClick={() => {
                  scrollToSection(item.id);
                  setIsOpen(false);
                }}
                className="cursor-pointer hover:text-gray-500"
              >
                {item.label}
              </li>
            ))}
          </ul>
          <button 
            onClick={() => setIsOpen(false)} 
            className="border border-black rounded-full px-6 py-2 text-lg transition duration-300 hover:bg-black hover:text-white cursor-pointer w-[80%] max-w-xs bg-transparent"
          >
            OUR MENU
          </button>
        </div>
      )}

    </nav>
  )
}

export default Navbar