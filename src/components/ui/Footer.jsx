import React from "react";
import Facebook from "../../assets/facebook.svg";
import Linkedin from "../../assets/linkedin.svg";
import Logo from "../../assets/logo-alt.svg";
import Twitter from "../../assets/twitter.svg";
import ShortForm from "../ui/ShortForm";

const logos = [
  { name: "Facebook", src: Facebook, link: "https://facebook.com" },
  { name: "Linkedin", src: Linkedin, link: "https://linkedin.com" },
  { name: "Twitter", src: Twitter, link: "https://twitter.com" },
];

const links = [
  { name: "About us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Use Cases", href: "#cases" },
  { name: "Pricing", href: "#testimonials" },
  { name: "Blog", href: "#home" },
];

const Footer = () => {
  return (
    <section className="sm:px-5">
      <div className="w-full max-w-[1240px] mx-auto">
        {/* Main Footer Container */}
        <div className="px-[15px] bg-[#191A23] text-white py-[55px] lg:px-[60px] sm:rounded-t-[45px]">

          {/* Top Section */}
          <div className="flex flex-col lg:flex-row gap-7 items-center justify-between">
            {/* Logo */}
            <a href="#home">
              <img src={Logo} alt="Positivus Logo" />
            </a>

            {/* Navigation Links - all underlined */}
            <ul className="flex flex-col sm:flex-row gap-5">
              {links.map((link, index) => (
                <li key={index} className="text-center">
                  <a
                    className="underline hover:text-green transition duration-300"
                    href={link.href}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Social Icons */}
            <ul className="flex gap-5">
              {logos.map((logo, index) => (
                <li key={index}>
                  <a
                    href={logo.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-70 transition duration-300"
                  >
                    <img src={logo.src} alt={logo.name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Form Section */}
          <div className="flex flex-col lg:flex-row mt-[66px] mb-[51px]">
          
              {/* Contact heading with green background */}
              <div className="max-w-sm">
            <div className="inline-block bg-[#B9FF66] text-black px-4 py-1 rounded-md font-semibold mb-5">
              Contact us:
            </div>
              <div className="flex flex-col gap-4 text-gray-300">
                <span>Email: info@positivus.com</span>
                <span>Phone: 555-567-8901</span>
                <span className="flex flex-col">
                  <span>Address: 1234 Main St</span>
                  <span>Moonstone City, Stardust State 12345</span>
                </span>
              </div>
            </div>

            

            {/* Newsletter Form */}
            <div className="flex-grow my-10 lg:my-0 lg:ml-12">
              <ShortForm />
            </div>
          </div>

          {/* Divider */}
          <div className="h-[1px] bg-gray-700 mb-5"></div>

          {/* Bottom Section */}
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between text-center lg:text-left text-gray-400 text-sm">
            <span>
              @ 2026 Positivus. All Rights Reserved.
              <span className="ml-3">
                <a
                  className="underline hover:text-green transition"
                  href="#home"
                >
                  Privacy Policy
                </a>
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;