"use client";

import type React from "react";
import { useEffect, useState, useRef } from "react";
import { Trophy, Users, Award, GamepadIcon, Target, Star } from "lucide-react";

interface StatItem {
  value: string;
  label: string;
  suffix?: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
}

export function StatsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats: StatItem[] = [
    {
      value: "50",
      label: "Unique Features",
      suffix: "+",
      icon: Trophy,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      value: "500",
      label: "Happy Students",
      suffix: "+",
      icon: Users,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      value: "15",
      label: "FIDE Rated Coaches",
      suffix: "+",
      icon: Award,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
    {
      value: "1000",
      label: "Training Games",
      suffix: "+",
      icon: GamepadIcon,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ];

  return (
    <section
      id="stats-section"
      ref={sectionRef}
      className="relative py-16 md:py-24 bg-white overflow-hidden"
    >
      {/* Subtle Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(#2B6CB0 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-1.5 rounded-full mb-4">
            <Star className="w-3 h-3 md:w-4 md:h-4 text-blue-600 fill-blue-600" />
            <span className="text-[9px] md:text-[11px] font-bold text-blue-700 uppercase tracking-widest">Our Legacy</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight mb-4 md:mb-6">
            Numbers That Define Our <span className="text-blue-600">Excellence</span>
          </h2>
          <p className="text-slate-500 text-sm md:text-lg font-medium leading-relaxed px-4">
            From beginners to national champions, our impact on the Indian chess community is measured through decades of dedication.
          </p>
        </div>

        {/* Updated Grid: grid-cols-2 for mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`group relative p-5 md:p-8 rounded-3xl md:rounded-[2.5rem] bg-white border border-slate-100 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Responsive Icon Container */}
              <div className={`w-10 h-10 md:w-16 md:h-16 ${stat.bgColor} rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-8 group-hover:scale-110 transition-transform duration-500`}>
                <stat.icon className={`w-5 h-5 md:w-8 md:h-8 ${stat.color}`} />
              </div>

              <div className="space-y-1 md:space-y-2">
                <div className="flex items-baseline gap-0.5 md:gap-1">
                  <span className="text-2xl md:text-5xl font-black text-slate-900 tracking-tighter">
                    {stat.value}
                  </span>
                  <span className={`text-lg md:text-3xl font-bold ${stat.color}`}>
                    {stat.suffix}
                  </span>
                </div>
                
                <div className="text-slate-500 font-bold uppercase text-[9px] md:text-[12px] tracking-widest leading-tight">
                  {stat.label}
                </div>
              </div>

              {/* Decorative Corner Element (Hidden on small mobile to save space) */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
                <Target className={`w-5 h-5 ${stat.color} opacity-20`} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Proof Tag - Optimized for 2 columns */}
        <div className="mt-12 md:mt-20 flex flex-wrap justify-center items-center gap-4 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all">
           <div className="text-[10px] md:text-sm font-bold tracking-widest text-slate-400">AICF AFFILIATED</div>
           <div className="text-[10px] md:text-sm font-bold tracking-widest text-slate-400">FIDE CERTIFIED</div>
           <div className="text-[10px] md:text-sm font-bold tracking-widest text-slate-400">ISO 9001:2015</div>
           <div className="text-[10px] md:text-sm font-bold tracking-widest text-slate-400 uppercase">Estd. 2012</div>
        </div>
      </div>
    </section>
  );
}