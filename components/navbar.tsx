"use client";

import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { label: "About", href: "#" },
  { label: "Research", href: "#" },
  { label: "Academics", href: "#" },
  { label: "People", href: "#" },
  { label: "Diversity", href: "#" },
  { label: "News & Events", href: "#" },
];

export default function Navbar() {
  const [show, setShow] = useState(true);
  const [atTop, setAtTop] = useState(true);
  const [whiteBg, setWhiteBg] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setAtTop(currentY < 10);
      if (currentY < 10) {
        setShow(true);
        setWhiteBg(false);
      } else if (currentY > lastScrollY.current) {
        setShow(false);
      } else {
        setShow(true);
        setWhiteBg(true);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dynamic color for navbar contents
  const contentColor = atTop ? "text-white" : "text-black";
  const iconColor = atTop ? "text-white" : "text-black";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        show ? "translate-y-0" : "-translate-y-full"
      } ${
        atTop ? "bg-transparent" : whiteBg ? "bg-white shadow-md" : "bg-white/0"
      }`}
    >
      <div className="max-w-[1600px] mx-auto flex items-center justify-between px-4 md:px-12 py-4 md:py-6">
        {/* Logo and Department */}
        <div className="flex items-center space-x-4 md:space-x-6">
          <div className="flex flex-col items-start">
            <div className="flex items-center space-x-2">
              <div className="bg-white rounded w-10 h-10 flex items-center justify-center border border-gray-300">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="16" r="16" fill="#111" />
                  <text
                    x="16"
                    y="22"
                    textAnchor="middle"
                    fill="white"
                    fontSize="16"
                    fontWeight="bold"
                  >
                    CS
                  </text>
                </svg>
              </div>
              <span
                className={`hidden md:inline text-xs font-semibold tracking-widest ${contentColor} md:opacity-80`}
              >
                THE IIT
              </span>
            </div>
            <span
              className={`text-2xl font-bold leading-none ${contentColor} md:opacity-90 -mt-1`}
            >
              Bombay
            </span>
            <span
              className={`text-xs font-semibold tracking-widest ${contentColor} md:opacity-80`}
            >
              DEPARTMENT OF COMPUTER SCIENCE
            </span>
          </div>
        </div>
        {/* Nav Links */}
        <div
          className={`hidden lg:flex space-x-8 text-lg font-medium items-center ${contentColor}`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`hover:text-blue-300 md:hover:text-blue-700 transition-colors ${contentColor}`}
            >
              {link.label}
            </a>
          ))}
          <button
            className={`ml-4 p-1 rounded-full hover:bg-gray-200 transition-colors ${iconColor}`}
          >
            <svg
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          <button
            className={`ml-2 p-1 rounded-full hover:bg-gray-200 transition-colors ${iconColor}`}
          >
            <svg
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="7" r="4" />
              <path d="M5.5 21a7.5 7.5 0 0 1 13 0" />
            </svg>
          </button>
        </div>
        {/* Mobile menu icon */}
        <div className="flex lg:hidden items-center space-x-2">
          <button className="focus:outline-none">
            <svg
              width="28"
              height="28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              className={iconColor}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
