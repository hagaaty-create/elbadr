
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, MessageCircle, Shapes } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "الرئيسية", href: "/" },
  { label: "من نحن", href: "/about" },
  { label: "منتجاتنا", href: "/products" },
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

  const whatsappUrl = "https://wa.me/966500000000?text=مرحباً، أرغب في استفسار عن منتجات البدر للخشب";

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-8",
        scrolled ? "bg-white/95 backdrop-blur-xl border-b py-4 shadow-sm" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="w-12 h-12 bg-primary flex items-center justify-center text-white font-bold text-2xl group-hover:bg-accent transition-all">
            B
          </div>
          <div className="flex flex-col">
            <span className={cn("text-2xl font-bold leading-none tracking-tighter", !scrolled ? "text-white" : "text-black")}>
              البدر للخشب
            </span>
            <span className={cn("text-[10px] uppercase tracking-[0.3em] font-medium", !scrolled ? "text-white/60" : "text-muted-foreground")}>
              AlBadr Wood
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium tracking-wide hover:text-primary transition-colors",
                scrolled ? "text-foreground" : "text-white/80"
              )}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild variant="default" className="bg-primary hover:bg-accent text-white h-12 px-8 rounded-none">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              طلب عينات
            </a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn("md:hidden p-2", scrolled ? "text-foreground" : "text-white")}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 top-0 left-0 w-full h-screen bg-[#0a0a0a] z-[60] p-12 flex flex-col justify-center animate-in fade-in duration-500">
          <button className="absolute top-12 right-12 text-white" onClick={() => setIsOpen(false)}>
            <X className="w-10 h-10" />
          </button>
          <div className="flex flex-col gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-5xl font-bold text-white hover:text-primary transition-colors tracking-tighter"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-12">
               <Button asChild className="w-full h-16 bg-primary text-white text-xl">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  تحدث معنا الآن
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
