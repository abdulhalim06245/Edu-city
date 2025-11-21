"use client";

import React, { useState } from "react";
import TopHeader from "./HeaderComponents/TopHeader";
import MidHeader from "./HeaderComponents/MidHeader";
import Navbar from "./HeaderComponents/Navbar";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop Only */}
      <TopHeader />

      {/* Logo + Search + Menu Button */}
      <MidHeader openMenu={() => setIsOpen(true)} />

      {/* Desktop Navbar + Mobile Slide Menu */}
      <Navbar isOpen={isOpen} closeMenu={() => setIsOpen(false)} />
    </>
  );
};

export default Header;
