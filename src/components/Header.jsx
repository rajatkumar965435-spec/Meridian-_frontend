"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Myheader() {
  const [showPages, setShowPages] = useState(false);

  // Hover effect ki Tailwind classes ko humne Myheader ke andar rakh liya hai
  const navLinkClass = `
    relative px-[0.8em] py-[0.5em] text-[20px] font-semibold uppercase text-white/50 
    transition-all duration-[350ms] ease-in-out hover:text-[#3DA35D]
    
    /* Top-Right Corner (Before) */
    before:content-[''] before:absolute before:w-[14px] before:h-[14px] before:top-0 before:right-0 before:opacity-0 
    before:transition-all before:duration-[350ms] before:ease-in-out
    before:border-t-[3px] before:border-t-[#3E8914] before:border-r-[3px] before:border-r-[#2E640F]
    before:-translate-x-full before:translate-y-1/2
    hover:before:translate-x-0 hover:before:translate-y-0 hover:before:opacity-100
    
    /* Bottom-Left Corner (After) */
    after:content-[''] after:absolute after:w-[14px] after:h-[14px] after:bottom-0 after:left-0 after:opacity-0 
    after:transition-all after:duration-[350ms] after:ease-in-out
    after:border-b-[3px] after:border-b-[#2E640F] after:border-l-[3px] after:border-l-[#3E8914]
    after:translate-x-full after:-translate-y-1/2
    hover:after:translate-x-0 hover:after:translate-y-0 hover:after:opacity-100
  `;

  return (
    <div className="flex justify-between items-center px-8 py-4 bg-black shadow-md relative">
      {/* Logo Section */}
      <div>
        <Image
          src="/md.png"
          alt="Logo"
          width={140}
          height={60}
          className="h-auto"
        />
      </div>

      {/* Navigation Menu */}
      <nav>
        <ul className="flex items-center gap-8 font-bold justify-center">
          <li>
            <Link href="/home" className={navLinkClass}>
              HOME
            </Link>
          </li>
          <li>
            <Link href="/aboutus" className={navLinkClass}>
              ABOUTUS
            </Link>
          </li>
          <li>
            <Link href="/contact" className={navLinkClass}>
              CONTACT
            </Link>
          </li>
          <li>
            <Link href="/services" className={navLinkClass}>
              SERVICES
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}