"use client";

import { Card } from "@/components/ui/card";
import { Gamepad2, Monitor, Users, ChevronRight, Zap } from "lucide-react";
import Image from "next/image";

export function FeaturesSection() {
  const features = [
    {
      step: "01",
      icon: Gamepad2,
      title: "Advanced Game Area",
      description:
        "Players can engage in real-time matches by inviting peers. Coaches maintain full oversight with live spectator modes and integrated engine analysis for post-game practice.",
      image: "/chess-game-area-interface.jpg",
      color: "blue"
    },
    {
      step: "02",
      icon: Monitor,
      title: "Interactive Classrooms",
      description:
        'Experience seamless One-to-One or group sessions. Our "Open Classroom" feature allows students to drop in on expert lectures and participate in collaborative board analysis.',
      image: "/online-chess-class-interface.jpg",
      color: "emerald"
    },
    {
      step: "03",
      icon: Users,
      title: "Elite Team Management",
      description: "A comprehensive dashboard for academy heads to synchronize coaching schedules, track student Elo progress, and manage professional training workflows.",
      image: "/chess-team-management-dashboard.jpg",
      color: "purple"
    },
  ];

  return (
    <section id="features" className="relative py-24 bg-white overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 -skew-x-12 translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-1.5 rounded-full mb-6">
            <Zap className="w-4 h-4 text-blue-600 fill-blue-600" />
            <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">Platform Capabilities</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
            Integrated Tools for <span className="text-blue-600">Modern Chess</span>
          </h2>
          <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-2xl">
            Our institute leverages a professional-grade chess ecosystem to ensure students and coaches have everything they need for world-class training.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative flex flex-col"
            >
              {/* Image Showcase */}
              <div className="relative aspect-video rounded-[2rem] overflow-hidden mb-8 shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-slate-100 bg-slate-100">
                <Image
                  src={feature.image || "/placeholder.svg"}
                  alt={feature.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="relative pl-2">
                {/* Background Number */}
                <span className="absolute -top-6 -left-4 text-8xl font-black text-slate-50 select-none z-0">
                  {feature.step}
                </span>

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-100">
                      <feature.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                      {feature.title}
                    </h3>
                  </div>
                  
                  <p className="text-slate-500 font-medium leading-relaxed mb-6">
                    {feature.description}
                  </p>

                  <button className="flex items-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-widest hover:gap-3 transition-all">
                    Learn More 
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Feature Bar */}
        <div className="mt-24 p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 flex flex-wrap justify-center gap-10 md:gap-20">
           <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-600" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-widest">Real-time Analysis</span>
           </div>
           <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-600" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-widest">HD Video Streaming</span>
           </div>
           <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-purple-600" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-widest">Progress Analytics</span>
           </div>
           <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-amber-600" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-widest">Cloud Storage</span>
           </div>
        </div>
      </div>
    </section>
  );
}