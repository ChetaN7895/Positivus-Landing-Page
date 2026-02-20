import React, { useState } from "react";

const menuitems = [
  { href: "/about", label: "About us" },
  { href: "/services", label: "Services" },
  { href: "/#cases", label: "Use Cases" },
  { href: "/pricing", label: "Pricing" },
  { href: "/articles", label: "Blog" },
];

const navButton = {
  href: "https://github.com/ChetaN7895/",
  label: "Request a quote",
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <div className="mt-20">
      <nav className="w-full top-0 left-0 z-50 fixed bg-white">
        <header className="flex flex-col lg:flex-row justify-between items-center my-5 px-6 md:px-32">

          {/* Logo + Mobile Icon */}
          <div className="flex w-full lg:w-auto items-center justify-between">
            <a href="/" className="flex items-center space-x-3">
              <img src="/Logo.svg" className="h-8" alt="Logo" />
            </a>

            {/* Mobile Toggle */}
            <div className="block lg:hidden">
              <div
                onClick={toggleMenu}
                className="w-8 h-8 text-black cursor-pointer"
              >
                {isOpen ? (
                  // Close Icon
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="w-8 h-8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  // Hamburger Icon
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="w-8 h-8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <nav
            className={`w-full lg:w-auto mt-2 lg:flex lg:mt-0 ${
              isOpen ? "block" : "hidden"
            }`}
          >
            <ul className="font-medium flex flex-col p-4 lg:p-0 mt-4 border rounded-lg lg:flex-row lg:space-x-8 lg:mt-0 lg:border-0">

              {menuitems.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    onClick={closeMenu}
                    className="block py-2 px-3 text-black rounded lg:bg-transparent lg:p-0"
                  >
                    {item.label}
                  </a>
                </li>
              ))}

              {/* Mobile Button */}
              <div className="lg:hidden flex items-center justify-center mt-3 gap-4">
                <a
                  href={navButton.href}
                  onClick={closeMenu}
                  className="px-9 py-5 rounded-2xl border border-zinc-900 bg-white hover:bg-black text-black hover:text-white inline-flex"
                >
                  <h2 className="text-center text-xl font-normal leading-7">
                    {navButton.label}
                  </h2>
                </a>
              </div>
            </ul>
          </nav>

          {/* Desktop Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={navButton.href}
              className="px-9 py-5 rounded-2xl border border-zinc-900 bg-white hover:bg-black text-black hover:text-white inline-flex"
            >
              <h2 className="text-center text-xl font-normal leading-7">
                {navButton.label}
              </h2>
            </a>
          </div>

        </header>
      </nav>
    </div>
  );
};

export default Navbar;
