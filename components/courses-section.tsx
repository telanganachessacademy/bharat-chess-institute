"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Clock, Users, Star, ArrowRight, CheckCircle2, BookOpen } from "lucide-react";
import Link from "next/link";

export function CoursesSection() {
  const courses = [
    {
      title: "Beginner Chess Course",
      level: "Level 01",
      description: "Perfect for those starting their chess journey. Learn basic rules, piece movements, and fundamental strategies.",
      duration: "4 weeks",
      students: "50+",
      rating: 4.9,
      price: "₹2,999",
      accent: "blue",
      features: ["Basic rules and movements", "Opening principles", "Tactical patterns", "Endgame basics"],
      bg: "bg-blue-50/50",
      text: "text-blue-600",
      border: "border-blue-100",
    },
    {
      title: "Intermediate Training",
      level: "Level 02",
      description: "Advance your skills with complex strategies, positional play, and structured tournament preparation.",
      duration: "8 weeks",
      students: "30+",
      rating: 4.8,
      price: "₹4,999",
      accent: "emerald",
      features: ["Advanced tactics", "Positional understanding", "Opening repertoire", "Tournament play"],
      bg: "bg-emerald-50/50",
      text: "text-emerald-600",
      border: "border-emerald-100",
    },
    {
      title: "Advanced Masterclass",
      level: "Level 03",
      description: "Elite training for serious players aiming for competitive chess and significant rating improvement.",
      duration: "12 weeks",
      students: "15+",
      rating: 5.0,
      price: "₹7,999",
      accent: "purple",
      features: ["Master-level analysis", "Psychological prep", "Advanced endgames", "Personal coaching"],
      bg: "bg-purple-50/50",
      text: "text-purple-600",
      border: "border-purple-100",
    },
  ];

  return (
    <section id="courses" className="relative py-24 bg-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(#2B6CB0 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-1.5 rounded-full mb-4">
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">Curriculum</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
            Our Training <span className="text-blue-600">Programs</span>
          </h2>
          <p className="text-slate-500 text-lg font-medium">
            Choose from comprehensive chess programs designed for every skill level, from novices to rated players.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className={`relative flex flex-col bg-white border ${course.border} rounded-[2.5rem] p-8 transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] hover:-translate-y-2 group`}
            >
              {/* Level Badge */}
              <div className={`inline-flex self-start px-3 py-1 rounded-full ${course.bg} ${course.text} text-[10px] font-black uppercase tracking-widest mb-6`}>
                {course.level}
              </div>

              <div className="mb-8">
                <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {course.title}
                </h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed mb-6">
                  {course.description}
                </p>

                {/* Course Metadata */}
                <div className="flex items-center gap-4 py-4 border-y border-slate-50">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[11px] font-bold text-slate-600 uppercase">{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[11px] font-bold text-slate-600 uppercase">{course.students} Students</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span className="text-[11px] font-bold text-slate-600 uppercase">{course.rating}</span>
                  </div>
                </div>
              </div>

              {/* Syllabus List */}
              <div className="space-y-4 mb-10">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">What you'll learn</h4>
                {course.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-3">
                    <CheckCircle2 className={`w-4 h-4 ${course.text} opacity-70`} />
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-tight">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Price & CTA */}
              <div className="mt-auto pt-8 border-t border-slate-50">
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl font-black text-slate-900">{course.price}</span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">/ course</span>
                </div>
                <Link href="/contact" className="block w-full">
                  <Button className="w-full bg-slate-900 hover:bg-blue-600 text-white font-bold h-12 rounded-xl transition-all duration-300 group">
                    Enroll Now
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Social Proof */}
        <div className="mt-16 text-center">
          <p className="text-slate-400 text-sm font-medium">
            Not sure which level is right for you? 
            <Link href="/contact" className="ml-2 text-blue-600 font-bold hover:underline">
              Take a Free Level Assessment →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}