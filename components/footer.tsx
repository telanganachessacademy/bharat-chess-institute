"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  ExternalLink,
  ChevronRight,
} from "lucide-react";

export function Footer() {
  const socialLinks = [
    { icon: Facebook, href: "https://www.facebook.com/telanganachessacademy", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Our Courses", href: "/courses" },
    { name: "Meet Coaches", href: "/coaches" },
    { name: "Events", href: "/events" },
    { name: "Contact Us", href: "/contact" },
    { name: "Online Portal", href: "https://app.chesslang.com/app" },
  ];

  const networkLinks = [
  // Telangana Network
  {
    name: "Telangana Chess Academy",
    href: "https://telanganachessacademy.com/",
  },
  {
    name: "Telangana Chess Institute",
    href: "https://telanganachess.com/",
  },
  {
    name: "Telangana Chess School",
    href: "https://www.telanganachessschool.com/",
  },
  {
    name: "Telangana Chess School",
    href: "https://www.telanganachessachool.com/",
  },
  {
    name: "Telangana Chess Foundation",
    href: "https://www.telanganachessfoundation.com/",
  },
  {
    name: "Telangana Sports Academy",
    href: "https://www.telanganasportsacademy.com/",
  },
  {
    name: "Telangana Chess Centre",
    href: "/",
  },

  // Bharat Network
  {
    name: "Bharat Chess Academy",
    href: "https://www.bharatchessacademy.com/",
  },
  {
    name: "Bharat Chess School",
    href: "https://bharatchess.com/",
  },
  {
    name: "Bharat Chess School",
    href: "https://www.bharatchessschool.com/",
  },
  {
    name: "Bharat Chess Institute",
    href: "http://www.bharatchessinstitute.com/",
  },
  {
    name: "Bharat Sports Academy",
    href: "https://www.bharatsportsacademy.com/",
  },

  // Hyderabad Network
  {
    name: "Hyderabad Chess Institute",
    href: "https://www.hyderabadchessinstitute.com/",
  },
  {
    name: "Hyderabad Chess Club",
    href: "https://www.hyderabadchessclub.com/",
  },

  // Student Portal
  {
    name: "Live Student Classroom",
    href: "https://app.chesslang.com/app",
  },
];

  return (
    <footer className="bg-slate-950 text-slate-400 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          
          {/* Column 1: Brand Identity */}
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-10 h-10 bg-white rounded-xl flex items-center justify-center p-1">
                 <Image src="/logo.ico" alt="Logo" width={32} height={32} />
              </div>
              <span className="text-xl font-black text-white tracking-tight whitespace-nowrap">
                Bharat Chess <span className="text-blue-500">Institute</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-500 font-medium">
              A premier FIDE-certified institution dedicated to nurturing the next generation of strategic thinkers and international chess champions.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:pl-12">
            <h4 className="text-[11px] font-black text-white uppercase tracking-[0.2em] mb-8">Resources</h4>
            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm font-bold hover:text-blue-500 transition-colors"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-700 group-hover:text-blue-500" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Institutional Network */}
          <div>
            <h4 className="text-[11px] font-black text-white uppercase tracking-[0.2em] mb-8">Our Network</h4>
            <ul className="space-y-5">
              {networkLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    target="_blank"
                    className="group flex flex-col gap-1"
                  >
                    <span className="text-sm font-bold text-slate-300 group-hover:text-blue-500 transition-colors">
                      {link.name}
                    </span>
                    <span className="text-[10px] font-medium text-slate-600 flex items-center gap-1 group-hover:text-slate-400">
                      Visit Domain <ExternalLink className="w-2.5 h-2.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Support */}
          <div className="bg-slate-900/50 p-8 rounded-[2rem] border border-slate-900">
            <h4 className="text-[11px] font-black text-white uppercase tracking-[0.2em] mb-8">Support Center</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shrink-0">
                   <Phone className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Direct Line</p>
                  <p className="text-sm font-bold text-white tracking-tight">+91 9864646481</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shrink-0">
                   <Mail className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Email Inquiry</p>
                  <p className="text-sm font-bold text-white tracking-tight break-all">info@bharatchess.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shrink-0">
                   <MapPin className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Campus</p>
                  <p className="text-sm font-bold text-white tracking-tight leading-relaxed">
                    Kothapet, Hyderabad <br />
                    Telangana, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-slate-900">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[11px] font-bold text-slate-600 uppercase tracking-[0.2em]">
              © {new Date().getFullYear()} Bharat Chess Institute. All Rights Reserved.
            </p>
            <div className="flex gap-8">
              <Link
                href="/terms"
                className="text-[11px] font-black text-slate-500 hover:text-white uppercase tracking-widest transition-colors"
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                className="text-[11px] font-black text-slate-500 hover:text-white uppercase tracking-widest transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/sitemap"
                className="text-[11px] font-black text-slate-500 hover:text-white uppercase tracking-widest transition-colors"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
