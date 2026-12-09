"use client";

import { Button } from "@/components/ui/button";
import {
  Play,
  Users,
  Trophy,
  Sparkles,
  Award,
  VideoIcon,
  BellIcon,
  ChevronRight,
  Crown,
  CheckCircle2,
} from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    "/hero-1.jpg",
    "/hero-2.jpg",
    "/hero-3.jpg",
    "/hero-5.jpg",
    "/hero.jpeg",
  ];

  const meetingLinks = [
    {
      href: "https://meet.google.com/isn-hyzm-bdk",
      icon: VideoIcon,
      label: "TCA MEETING",
      bg: "from-blue-500 to-indigo-600",
    },
    {
      href: "https://meet.jit.si/TelanganaChessAcademy",
      icon: Play,
      label: "START CALL",
      bg: "from-cyan-500 to-sky-600",
    },
    {
      href: "https://meet.google.com/nhx-mfzc-fsi",
      icon: Play,
      label: "G-MEET",
      bg: "from-purple-500 to-fuchsia-600",
    },
    {
      href: "https://meet.google.com/mwk-zhcq-fts",
      icon: Sparkles,
      label: "BCA MEETING",
      bg: "from-emerald-500 to-teal-600",
    },
    {
      href: "https://meet.google.com/azx-brjh-ccv",
      icon: BellIcon,
      label: "HCI MEETING",
      bg: "from-green-500 to-lime-600",
    },
    {
      href: "https://meet.google.com/aoq-xcnz-mwx",
      icon: BellIcon,
      label: "COACH NARESH",
      bg: "from-orange-500 to-red-600",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-20 flex items-center overflow-hidden bg-slate-50"
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2v-4h4v-2H6zM36 4V0h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} 
      />

      <div className="container max-w-7xl mx-auto px-6 lg:px-12 relative z-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT COLUMN */}
          <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100 shadow-sm">
                <Crown className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-[0.15em]">Whatsapp +91 98 64 64 64 81</span>
              </div>
              
              <h1 className="text-xl md:text-5xl lg:text-3xl font-black tracking-tighter text-slate-900 leading-[1.1] whitespace-nowrap">
                Bharat Chess <span className="text-blue-600">Institute</span>
              </h1>
              
            </div>

            {/* PRIMARY CTA BUTTONS - COLORS KEPT SAME */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-[#38A169] text-[#38A169] hover:bg-[#38A169] hover:text-white font-bold h-14 px-8 rounded-xl shadow-lg shadow-emerald-100 transition-all duration-300 group bg-white"
              >
                <Link href="https://www.telanganachessacademy.com/events" target="_blank">
                  <Trophy className="w-5 h-5 mr-2" />
                  EVENTS & TOURNAMENTS
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:opacity-90 text-white font-bold h-14 px-8 rounded-xl shadow-xl shadow-purple-200 transition-all duration-300 group"
              >
                <Link href="https://tcsonline.telanganachessschool.com" target="_blank">
                  <Users className="w-5 h-5 mr-2" />
                  ONLINE COACHING
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>

            {/* QUICK MEETING GRID - COLORS KEPT SAME */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <div className="h-[1px] w-8 bg-slate-200" /> Quick Access Portals
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {meetingLinks.map((link, idx) => (
                  <a 
                    key={idx} 
                    href={link.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block group"
                  >
                    <div className={`relative overflow-hidden bg-gradient-to-br ${link.bg} p-3.5 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2.5 text-white`}>
                      <link.icon className="w-3.5 h-3.5" />
                      <span className="font-bold text-[11px] uppercase tracking-wide">
                        {link.label}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* STATS - UPDATED LOOK */}
            <div className="flex items-center gap-8 pt-4">
              {[
                { label: "Events", val: "120+" },
                { label: "Students", val: "600+" },
                { label: "Champions", val: "60+" }
              ].map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-2xl font-black text-slate-900 leading-none">{stat.val}</span>
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN – Modern Carousel */}
          <div className="relative animate-in fade-in zoom-in duration-1000">
            <div className="relative w-full aspect-[7/5] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-[12px] border-white">
              {images.map((src, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === currentImageIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`Academy Slide ${index + 1}`}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>
              ))}
              
              {/* Carousel Indicators */}
              <div className="absolute bottom-6 right-8 flex gap-2">
                {images.map((_, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`h-1.5 rounded-full transition-all ${currentImageIndex === idx ? "w-8 bg-white" : "w-2 bg-white/40"}`} 
                  />
                ))}
              </div>
            </div>

            {/* Floating Decorative Element */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl hidden md:flex items-center gap-4 border border-slate-100">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Registered Institute</p>
                <p className="text-xs text-slate-500">Government Certified</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
