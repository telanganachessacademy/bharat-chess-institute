"use client";

import { useState } from "react";
import { Menu, X, Phone, Mail, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface NavItem {
  name: string;
  href: string;
  isExternal?: boolean;
}

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Exact sequence from your original code
  const navItems: NavItem[] = [
    { name: "Home", href: "/" },
    { name: "ONLINE COACHING", href: "https://tcsonline.telanganachessschool.com", isExternal: true },
    { name: "EVENTS", href: "https://www.telanganachessacademy.com/events", isExternal: true },
    { name: "Courses", href: "/courses" },
    { name: "Our Coaches", href: "/coaches" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blogs", href: "/blogs" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed w-full top-0 z-50 bg-white shadow-sm border-b border-slate-100">
      {/* Top Bar: Contact Info */}
      <div className="hidden md:block bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center text-[13px] font-medium text-slate-600">
          <div className="flex items-center gap-6">
            <a href="tel:+919864646481" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              +91 9864646481
            </a>
            <a href="mailto:bharatchessinstitute@gmail.com" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <Mail className="w-3.5 h-3.5 text-blue-600" />
              bharatchessinstitute@gmail.com
            </a>
          </div>
          <div className="text-slate-400 italic">Master the game of kings</div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center h-20">
          
          {/* One-line Title & Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="relative w-10 h-10 md:w-12 md:h-12">
              <Image
                src="/logo.jpeg"
                alt="Logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight whitespace-nowrap">
              Bharat Chess <span className="text-blue-600">Institute</span>
            </span>
          </Link>

          {/* Desktop Menu - Exact same sequence */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.name}>
                {item.isExternal ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 px-3 py-2 text-[14px] font-bold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all uppercase tracking-tight"
                  >
                    {item.name}
                    <ExternalLink className="w-3 h-3 opacity-50" />
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="px-3 py-2 text-[14px] font-bold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all uppercase tracking-tight"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`lg:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-xl transition-all duration-300 ${
          isMobileMenuOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-4"
        }`}
      >
        <div className="flex flex-col p-4 bg-white">
          {navItems.map((item) => (
            <div key={item.name} className="border-b border-slate-50 last:border-none">
              {item.isExternal ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-4 px-2 text-base font-bold text-slate-800"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </a>
              ) : (
                <Link
                  href={item.href}
                  className="block py-4 px-2 text-base font-bold text-slate-800"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
          <div className="mt-4 p-4 bg-slate-50 rounded-xl space-y-3">
             <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Contact Support</p>
             <p className="text-sm font-semibold text-slate-900">+91 9864646481</p>
          </div>
        </div>
      </div>
    </header>
  );
}
