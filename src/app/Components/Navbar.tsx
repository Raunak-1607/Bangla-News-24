import React from "react";
import Image from "next/image";
import logo from "../assets/logo.webp";
import NavLinks from "./NavLinks";
import AuthInfo from "./AuthInfo";
import Link from "next/link";

const Navbar = () => {
  const date = new Date().toLocaleDateString("bn-BD", {
    dateStyle: "full",
  });
  return (
    <header className="bg-transparent">
      <div className="container mx-auto px-4">
        {/* Top bar: logo + auth */}
        <div className="flex items-center justify-between py-2">
          {/* Logo */}

          <Link href={"/"}>
          
          <div className="flex items-center gap-2">
            <Image src={logo} alt="logo" height={40} width={50} />
            <div>
              <span className="text-lg sm:text-[1.5rem] font-bold text-red-800 leading-tight block">
                Bangla News 24
              </span>
              <p className="text-[10px] sm:text-xs text-gray-500 hidden sm:block">{date}</p>
            </div>
          </div>
          </Link>

          {/* Auth buttons */}
          <AuthInfo />
        </div>

        {/* Nav links — scrollable on mobile */}
        <div className="border-t border-gray-100">
          <NavLinks />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
