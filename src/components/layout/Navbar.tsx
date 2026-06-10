
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "الرئيسية", href: "/" },
  { label: "عن البدر", href: "/about" },
  { label: "منتجاتنا", href: "/products" },
  { label: "الاستدامة", href: "/sustainability" },
  { label: "تواصل معنا", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-[90] transition-all duration-500 px-6 md:px-12",
        scrolled 
          ? "bg-white/95 backdrop-blur-md py-4 border-b border-neutral-100 shadow-sm" 
          : "bg-transparent py-8"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex flex-col">
            <span className={cn(
              "text-xl md:text-2xl font-black tracking-tighter transition-colors",
              !scrolled ? "text-[#111]" : "text-[#111]"
            )}>
              البدر <span className="text-primary">للخشب</span>
            </span>
            <span className="text-[7px] uppercase tracking-[0.4em] font-bold text-neutral-400">
              ALBADR WOODWORKS
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-600 hover:text-primary transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link 
            href="/contact" 
            className="bg-[#111] text-white px-8 py-3 text-[10px] font-bold tracking-widest hover:bg-primary transition-all duration-300 shadow-xl"
          >
            اطلب عينتك
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-[#111]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 bg-white z-[100] flex flex-col p-12 animate-in fade-in slide-in-from-top duration-500">
          <div className="flex justify-between items-center mb-20">
             <span className="text-2xl font-black">البدر <span className="text-primary">للخشب</span></span>
             <button onClick={() => setIsOpen(false)}>
                <X className="w-8 h-8" />
             </button>
          </div>
          <div className="flex flex-col gap-10">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-4xl font-black tracking-tighter text-[#111] hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
