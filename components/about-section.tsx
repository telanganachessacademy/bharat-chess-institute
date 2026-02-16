"use client";

import { Card } from "@/components/ui/card";
import { CheckCircle, Target, Users, Award, ExternalLink, Globe, ShieldCheck, Zap } from "lucide-react";
import Image from "next/image";

export function AboutSection() {
  const features = [
    {
      icon: Target,
      title: "Professional Training",
      description: "Learn from FIDE-rated instructors and professional coaches with international experience.",
      bg: "bg-blue-50",
      color: "text-blue-600",
    },
    {
      icon: ShieldCheck,
      title: "Safe Environment",
      description: "A secure, focused learning atmosphere designed for students to develop cognitive skills.",
      bg: "bg-emerald-50",
      color: "text-emerald-600",
    },
    {
      icon: Award,
      title: "Quality Excellence",
      description: "Rigorous training standards that help students excel in national and international circuits.",
      bg: "bg-amber-50",
      color: "text-amber-600",
    },
    {
      icon: Zap,
      title: "Proven Methods",
      description: "Time-tested pedagogical approaches derived from decades of collective coaching mastery.",
      bg: "bg-purple-50",
      color: "text-purple-600",
    },
  ];

  const processSteps = [
    { label: "Visit Website", value: "bharatchessinstitute.com" },
    { label: "Navigation", value: "Select 'Online Coaching'" },
    { label: "Demo Access", value: "Enter Credentials Below" },
  ];

  return (
    <section id="about" className="relative py-24 bg-white overflow-hidden">
      {/* Background Subtle Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(#2B6CB0 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Top Part: Philosophy & Access */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-1.5 rounded-full">
              <Globe className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">Our Global Network</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">
              Professional Chess Training <span className="text-blue-600">Reimagined.</span>
            </h2>

            {/* Institute Links */}
            <div className="grid sm:grid-cols-2 gap-4">
              <a href="https://www.Bharatchessinstitute.com" className="group p-4 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all">
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Main Campus</p>
                <p className="text-sm font-bold text-slate-900 flex items-center justify-between">
                  Bharat Chess Institute <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </p>
              </a>
              <a href="https://www.hyderabadchessinstitute.com" className="group p-4 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all">
                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Partner Institute</p>
                <p className="text-sm font-bold text-slate-900 flex items-center justify-between">
                  Hyderabad Chess Institute <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </p>
              </a>
            </div>

            {/* Login Process Card */}
            <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 rounded-full blur-3xl" />
               <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                 Demo Online Access
               </h4>
               <div className="space-y-4">
                 {processSteps.map((step, i) => (
                   <div key={i} className="flex justify-between items-center border-b border-white/5 pb-2">
                     <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{step.label}</span>
                     <span className="text-sm font-medium text-slate-200">{step.value}</span>
                   </div>
                 ))}
                 <div className="pt-4 flex gap-4">
                    <div className="flex-1 bg-white/5 rounded-xl p-3 border border-white/10 text-center">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">User Name</p>
                      <p className="text-blue-400 font-mono font-bold">tca</p>
                    </div>
                    <div className="flex-1 bg-white/5 rounded-xl p-3 border border-white/10 text-center">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Password</p>
                      <p className="text-blue-400 font-mono font-bold">0123</p>
                    </div>
                 </div>
               </div>
            </div>
          </div>

          {/* Right Image Content */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
              <Image
                src="/chess-academy-instructor-teaching-students.jpg"
                alt="Instruction"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
            </div>
            {/* Floating Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-[2rem] shadow-xl border border-slate-100 flex items-center gap-4">
               <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 font-black text-xl">
                 12+
               </div>
               <div>
                 <p className="text-xs font-black text-slate-900 uppercase tracking-widest leading-none">Years of</p>
                 <p className="text-sm font-medium text-slate-500">Excellence</p>
               </div>
            </div>
          </div>
        </div>

        {/* Section Title: About Us */}
        <div className="text-center max-w-3xl mx-auto mb-16 pt-16 border-t border-slate-50">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">About Our <span className="text-blue-600">Mission</span></h2>
          <p className="text-slate-500 text-lg font-medium leading-relaxed">
            Founded with a vision to modernize traditional chess education, we focus on building a strong strategic foundation that serves students well beyond the board.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className="group p-8 bg-white border border-slate-100 rounded-[2.5rem] transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:-translate-y-1"
            >
              <div className={`w-14 h-14 ${f.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <f.icon className={`w-7 h-7 ${f.color}`} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">{f.title}</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}