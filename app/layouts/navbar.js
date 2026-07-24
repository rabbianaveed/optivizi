/*'use client';
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Link,
  Button,
} from "@heroui/react";
import { useState } from "react";

export default function AppNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "What we do", href: "/services" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Pricing", href: "/pricing" },
    { name: "Careers", href: "/careers" },
  ];

  return (
    <Navbar 
      onMenuOpenChange={setIsMenuOpen} 
      className="bg-white shadow-sm border-b"
      maxWidth="xl"
      position="static"
    >
  
      <NavbarBrand>
        <Link href="/" className="font-bold text-2xl text-gray-900">
          Optiv
        </Link>
      </NavbarBrand>


      <NavbarContent className="hidden lg:flex gap-8" justify="center">
        {menuItems.map((item, index) => (
          <NavbarItem key={index}>
            <Link 
              href={item.href} 
              className="text-gray-700 hover:text-green-600 font-medium text-base transition-colors"
            >
              {item.name}
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>

      <NavbarContent justify="end">
        <NavbarItem className="hidden lg:flex">
          <Button 
            as={Link} 
            href="/contact"
            className="bg-green-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Get In Touch ~
          </Button>
        </NavbarItem>
        
        
        <NavbarMenuToggle 
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="lg:hidden"
        />
      </NavbarContent>

    
      <NavbarMenu className="pt-8">
        {menuItems.map((item, index) => (
          <NavbarMenuItem key={index}>
            <Link
              className="w-full text-gray-700 py-3 text-lg font-medium hover:text-green-600 transition-colors"
              href={item.href}
              size="lg"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </Link>
          </NavbarMenuItem>
        ))}
        <NavbarMenuItem className="pt-4">
          <Button 
            as={Link} 
            href="/contact"
            className="w-full bg-green-600 text-white font-semibold py-3 text-lg hover:bg-green-700"
            onClick={() => setIsMenuOpen(false)}
          >
            Get In Touch ~
          </Button>
        </NavbarMenuItem>
      </NavbarMenu>
    </Navbar>
  );
}
  */
 /*
   'use client';
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Link,
  Button,
} from "@heroui/react";
import { useState } from "react";

export default function AppNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "What we do", href: "/services" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Pricing", href: "/pricing" },
    { name: "Careers", href: "/careers" },
  ];

  return (
    <Navbar 
      onMenuOpenChange={setIsMenuOpen} 
    
        className="bg-black shadow-md py-4 rounded-xl max-w-7xl mx-auto px-4"
      maxWidth="full"
      isBordered
    >

      <NavbarBrand>
        <Link href="/" className="text-2xl font-bold text-white">
          Optiv
        </Link>
      </NavbarBrand>


      <NavbarContent className="hidden lg:flex gap-8" justify="center">
        {menuItems.map((item, index) => (
          <NavbarItem key={index}>
            <Link 
              href={item.href} 
              className="text-white hover:text-blue-600 font-medium transition-colors duration-200"
            >
              {item.name}
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>


      <NavbarContent justify="end">
        <NavbarItem className="hidden lg:flex">
          <Button 
            as={Link} 
            href="/contact"
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-200"
          >
            Get In Touch ~
          </Button>
        </NavbarItem>
        

        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="lg:hidden"
        />
      </NavbarContent>

  
      <NavbarMenu className="bg-white pt-8">
        {menuItems.map((item, index) => (
          <NavbarMenuItem key={index}>
            <Link
              className="w-full text-gray-700 py-3 text-lg font-medium hover:text-blue-600 transition-colors"
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </Link>
          </NavbarMenuItem>
        ))}
        <NavbarMenuItem className="pt-4">
          <Button 
            as={Link} 
            href="/contact"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 text-lg"
            onClick={() => setIsMenuOpen(false)}
          >
            Get In Touch ~
          </Button>
        </NavbarMenuItem>
      </NavbarMenu>
    </Navbar>
  );
}
*/
/*
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "#trusted-by", label: "What we do" },
    { href: "/portfolio", label: "Case Studies" },
    { href: "/pricing", label: "Pricing" },
    { href: "#careers", label: "Careers" }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    const controlHeader = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 100) {
        // At top of page - always show header
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down - hide header
        setIsVisible(false);
      } else {
        // Scrolling up - show header
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlHeader, { passive: true });

    return () => window.removeEventListener('scroll', controlHeader);
  }, [lastScrollY]);

  return (
    <header className={`
      w-full bg-[#102925]  fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-in-out
      ${isVisible ? 'translate-y-0' : '-translate-y-full'}
    `}>
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 xl:px-[100px] py-4 sm:py-[22px] ">
        <div className="flex items-center justify-between p-2 sm:p-[12px] rounded-[20px] bg-[#081513]">
          

          <Link href="/" className="flex items-center flex-shrink-0">
            <img 
              alt="Optivizi" 
              width="140" 
              height="40" 
              className="w-auto h-8 sm:h-10"
              src="./logo.webp"
            
            />
          </Link>


          <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors text-sm font-medium text-gray-300 hover:text-white font-sans"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link 
            href="/contact"
            className="hidden lg:flex items-center justify-between cursor-pointer w-[144px] h-[40px] pl-[20px] pr-[12px] py-[14px] rounded-[12px] transition-colors flex-shrink-0 bg-[#96E2D6] hover:bg-[#7dd3c7]"
          >
            <span className="text-[14px] font-semibold leading-[140%] text-center whitespace-nowrap text-[#010101] font-sans">
              Get In Touch
            </span>
            <img 
              alt="Arrow" 
              loading="lazy" 
              width="20" 
              height="20" 
              className="w-5 h-5"
              src="./getintoucharrow.webp"
              />
          </Link>


          <button 
            className="lg:hidden p-2 transition-colors flex-shrink-0 text-gray-300 hover:text-white"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 rounded-[20px] bg-[#081513] p-6">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors text-base font-medium text-gray-300 hover:text-white py-2 font-sans"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              
      
              <Link 
                href="/contact"
                className="flex items-center justify-between cursor-pointer w-full h-12 px-5 py-3 rounded-[12px] transition-colors bg-[#96E2D6] hover:bg-[#7dd3c7] mt-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="text-sm font-semibold text-[#010101] font-sans">
                  Get In Touch
                </span>
                <img 
                  alt="Arrow" 
                  loading="lazy" 
                  width="20" 
                  height="20" 
                  className="w-5 h-5"
                  src="/_next/image?url=%2FAssets%2Fgetintoucharrow.png&w=48&q=75"
                />
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
*/
/*
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();


  const isWhiteNavbar = pathname === '/portfolio' || pathname === '/pricing';

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "#trusted-by", label: "What we do" },
    { href: "/portfolio", label: "Case Studies" },
    { href: "/pricing", label: "Pricing" },
    { href: "#careers", label: "Careers" }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    const controlHeader = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 100) {
        // At top of page - always show header
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down - hide header
        setIsVisible(false);
      } else {
        // Scrolling up - show header
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlHeader, { passive: true });

    return () => window.removeEventListener('scroll', controlHeader);
  }, [lastScrollY]);

  return (
    <header className={`
      w-full fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-in-out
      ${isVisible ? 'translate-y-0' : '-translate-y-full'}
      ${isWhiteNavbar ? 'bg-white shadow-md' : 'bg-[#102925]'}
    `}>
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 xl:px-[100px] py-4 sm:py-[22px]">
  
        <div className={`
          flex items-center justify-between p-2 sm:p-[12px] rounded-[20px]
          ${isWhiteNavbar ? 'bg-neutral-200' : 'bg-[#081513]'}
        `}>
          

          <Link href="/" className="flex items-center flex-shrink-0">
            <img 
              alt="Optivizi" 
              width="140" 
              height="40" 
              className="w-auto h-8 sm:h-10"
              src={isWhiteNavbar ? "./green.svg" : "./logo.webp"}
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-4 xl:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  transition-colors text-sm font-medium font-sans
                  ${isWhiteNavbar 
                    ? 'text-gray-700 hover:text-gray-900' 
                    : 'text-gray-300 hover:text-white'
                  }
                `}
              >
                {item.label}
              </Link>
            ))}
          </nav>

  
          <Link 
            href="/contact"
            className={`
              hidden lg:flex items-center justify-between cursor-pointer 
              w-[144px] h-[40px] pl-[20px] pr-[12px] py-[14px] rounded-[12px] 
              transition-colors flex-shrink-0
              ${isWhiteNavbar 
                ? 'bg-black hover:bg-[#0a1f1c]' 
                : 'bg-[#96E2D6] hover:bg-[#7dd3c7]'
              }
            `}
          >

                          <span className={`
                  text-sm font-semibold
                  ${isWhiteNavbar ? 'text-white'  : 'text-black'}
                `}>
                  Get In Touch
                </span>
          
              <img 
    alt="Arrow" 
    loading="lazy" 
    width="20" 
    height="20" 
    className={`w-5 h-5 ${isWhiteNavbar ? 'filter brightness-0 invert' : ''}`}
    src="./getintoucharrow.webp"
  />
          </Link>


          <button 
            className={`
              lg:hidden p-2 transition-colors flex-shrink-0
              ${isWhiteNavbar ? 'text-gray-700 hover:text-gray-900' : 'text-gray-300 hover:text-white'}
            `}
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            )}
          </button>
        </div>

  
        {isMobileMenuOpen && (
          <div className={`
            lg:hidden mt-4 rounded-[20px] p-6
            ${isWhiteNavbar ? 'bg-neutral-200' : 'bg-[#081513]'}
          `}>
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    transition-colors text-base font-medium py-2 font-sans
                    ${isWhiteNavbar 
                      ? 'text-gray-700 hover:text-gray-900' 
                      : 'text-gray-300 hover:text-white'
                    }
                  `}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
          
              <Link 
                href="/contact"
                className={`
                  flex items-center justify-between cursor-pointer w-full h-12 px-5 py-3 
                  rounded-[12px] transition-colors mt-4 font-sans
                  ${isWhiteNavbar 
                    ? 'bg-[#102925] hover:bg-[#0a1f1c]' 
                    : 'bg-[#96E2D6] hover:bg-[#7dd3c7]'
                  }
                `}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className={`
                  text-sm font-semibold
                  ${isWhiteNavbar ? 'text-white'  : 'text-dark'}
                `}>
                  Get In Touch
                </span>
          
      
                  <img 
    alt="Arrow" 
    loading="lazy" 
    width="20" 
    height="20" 
    className={`w-5 h-5 ${isWhiteNavbar ? 'filter brightness-0 invert' : ''}`}
    src="./getintoucharrow.webp"
  />

              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
*/
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();

  const isWhiteNavbar = pathname === "/portfolio" || pathname === "/pricing"|| pathname === "/contact";

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "#trusted-by", label: "What we do" },
    { href: "/portfolio", label: "Case Studies" },
    { href: "/pricing", label: "Pricing" },
    { href: "#careers", label: "Careers" },
  ];

  // Hide / show navbar on scroll
  useEffect(() => {
    const controlHeader = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 100) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", controlHeader, { passive: true });
    return () => window.removeEventListener("scroll", controlHeader);
  }, [lastScrollY]);

  // Lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* NAVBAR */}
      <header
        className={`
          fixed top-0 left-0 right-0 z-50 transition-transform duration-300
          ${isVisible ? "translate-y-0" : "-translate-y-full"}
          ${isWhiteNavbar ? "bg-white shadow-md" : "bg-[#102925]"}
        `}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 xl:px-[100px] py-4 sm:py-[22px]">
          <div
            className={`
              flex items-center justify-between p-3 rounded-[20px]
              ${isWhiteNavbar ? "bg-neutral-200" : "bg-[#081513]"}
            `}
          >
            {/* LOGO */}
            <Link href="/" className="flex items-center">
              <img
                src={isWhiteNavbar ? "./green.svg" : "./logo.webp"}
                alt="Optivizi"
                className="h-8 w-auto"
              />
            </Link>

            {/* DESKTOP NAV */}
            <nav className="hidden lg:flex items-center gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors
                    ${
                      isWhiteNavbar
                        ? "text-gray-700 hover:text-black"
                        : "text-gray-300 hover:text-white"
                    }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* DESKTOP CTA */}
            <Link
              href="/contact"
              className={`hidden lg:flex items-center gap-2 h-10 px-5 rounded-xl font-semibold text-sm
                ${
                  isWhiteNavbar
                    ? "bg-black text-[#96E2D6]"
                    : "bg-[#96E2D6] text-black"
                }`}
            >
              Get In Touch
            
              <img
  src="./getintoucharrow.webp"
  alt="Arrow"
  className="w-5 h-5"
  style={{
    filter: isWhiteNavbar
      ? "invert(71%) sepia(18%) saturate(520%) hue-rotate(140deg) brightness(105%) contrast(95%)"
      : "",
  }}
/>

            </Link>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className={`lg:hidden p-2
                ${isWhiteNavbar ? "text-gray-700" : "text-gray-200"}
              `}
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* BACKDROP */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-md lg:hidden"
        />
      )}

      {/* MOBILE SIDE DRAWER */}
      <aside
        className={`
          fixed top-0 right-0 h-full w-[85%] max-w-[360px] z-50
          transform transition-transform duration-300 ease-in-out lg:hidden
          ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}
          bg-[#081513]
        `}
      >
        {/* DRAWER HEADER */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <img src="./logo.webp" alt="Optivizi" className="h-8 w-auto" />

          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-white opacity-80 hover:opacity-100"
            aria-label="Close menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* DRAWER LINKS */}
        <nav className="flex flex-col px-6 pt-6 space-y-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium text-gray-200 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Navbar;
