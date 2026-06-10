
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "الرئيسية", href: "/" },
  { label: "من نحن", href: "/about" },
  { label: "المنتجات", href: "/products" },
  { label: "الاستدامة", href: "/sustainability" },
  { label: "اتصل بنا", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-8 py-10",
        scrolled ? "bg-white/80 backdrop-blur-2xl py-6 border-b" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="group">
          <div className="flex flex-col">
            <span className={cn("text-3xl font-black tracking-tighter transition-colors", scrolled ? "text-[#111]" : "text-[#111]")}>
              البدر <span className="text-primary">للخشب</span>
            </span>
            <span className={cn("text-[9px] uppercase tracking-[0.5em] font-bold opacity-50", scrolled ? "text-[#111]" : "text-[#111]")}>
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
              className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500 hover:text-primary transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link 
            href="/contact" 
            className="bg-[#111] text-white px-8 py-3 text-xs font-bold tracking-[0.2em] hover:bg-primary transition-colors"
          >
            اطلب عينات
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Full-screen Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 bg-white z-[60] flex flex-col p-12 animate-in fade-in duration-500">
          <button className="self-end mb-20" onClick={() => setIsOpen(false)}>
            <X className="w-10 h-10" />
          </button>
          <div className="flex flex-col gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-5xl font-black tracking-tighter hover:text-primary transition-colors"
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
