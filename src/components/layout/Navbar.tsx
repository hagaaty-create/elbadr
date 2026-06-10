
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "الرئيسية", href: "/" },
  { label: "من نحن", href: "/about" },
  { label: "منتجاتنا", href: "/products" },
  { label: "المشاريع", href: "/projects" },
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
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center text-white font-bold text-xl group-hover:bg-accent transition-colors">
            B
          </div>
          <div className="flex flex-col">
            <span className={cn("text-xl font-headline leading-none", !scrolled && "text-white")}>
              البدر للخشب
            </span>
            <span className={cn("text-[10px] uppercase tracking-widest font-medium", !scrolled ? "text-white/80" : "text-muted-foreground")}>
              AlBadr Wood
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium hover:text-primary transition-colors",
                scrolled ? "text-foreground" : "text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild variant="default" className="bg-primary hover:bg-accent text-white rounded-none px-6">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              طلب عرض سعر
            </a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn("md:hidden p-2", scrolled ? "text-foreground" : "text-white")}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-t p-6 flex flex-col gap-4 shadow-xl md:hidden animate-in slide-in-from-top duration-300">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-lg font-medium text-foreground py-2 border-b border-muted last:border-0"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild className="w-full mt-4 bg-primary text-white h-12">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              طلب عرض سعر
            </a>
          </Button>
        </div>
      )}
    </nav>
  );
}
