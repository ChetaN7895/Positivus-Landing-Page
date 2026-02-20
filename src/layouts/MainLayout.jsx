import { useEffect } from "react";
import Footer from "../components/ui/Footer";
import Navbar from "../components/ui/Navbar";
import MainHead from "./MainHead";
import "../styles/global.css";

const Layout = ({ children, ...props }) => {
  useEffect(() => {
    // If you are using Lenis via npm:
    // import Lenis from '@studio-freight/lenis'
    // Initialize here if needed
  }, []);

  return (
    <>
      <MainHead {...props} />

      <style>
        {`
          html.lenis {
            height: auto;
          }
          .lenis.lenis-smooth {
            scroll-behavior: auto;
          }
          .lenis.lenis-smooth [data-lenis-prevent] {
            overscroll-behavior: contain;
          }
          .lenis.lenis-stopped {
            overflow: hidden;
          }
        `}
      </style>

      <div className="bg-white font-grotesk">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </div>
    </>
  );
};

export default Layout;
