// src/components/Header.tsx
import { useState } from "react";
import Logo from "../Logo";
import Container from "../Container";

const Header = () => {
  const [openNav, setOpenNav] = useState(false);

  return (
    <header className="bg-white border-b shadow-sm">
      <Container className="px-5 sm:px-8 md:px-15 lg:px-20 2xl:px-40">
        <div className="mx-auto max-w-screen-2xl flex items-center justify-between px-4 py-3">
          <Logo />

          {/* Desktop menu */}
          <nav className="hidden md:flex gap-6">
            <a href="/" className="hover:text-shop_dark_green">
              Home
            </a>
            <a href="/about" className="hover:text-shop_dark_green">
              About
            </a>
            <a href="/contact" className="hover:text-shop_dark_green">
              Contact
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setOpenNav((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {openNav ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile menu */}
        {openNav && (
          <nav className="md:hidden bg-white border-t">
            <a href="/" className="block px-4 py-2 hover:bg-gray-100">
              Home
            </a>
            <a href="/about" className="block px-4 py-2 hover:bg-gray-100">
              About
            </a>
            <a href="/contact" className="block px-4 py-2 hover:bg-gray-100">
              Contact
            </a>
          </nav>
        )}
      </Container>
    </header>
  );
};

export default Header;
