"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  Star,
  Users,
  Clock,
  BookOpen,
  Target,
  Zap,
  Crown,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";

export default function CoursesPage() {
  const [expandedCourses, setExpandedCourses] = useState<{ [key: number]: boolean }>({});

  const toggleFeatures = (index: number) => {
    setExpandedCourses((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const courses = [
    {
      title: "Beginner Level – 1",
      level: "Novice",
      duration: "3 Months",
      price: "₹15,000",
      students: "50+",
      rating: "4.9",
      icon: BookOpen,
      accent: "blue",
      description: "Perfect for complete beginners starting their chess journey. Focuses on fundamentals.",
      features: [
        "Introduction to Chess",
        "Chess Board setup and Name of Pieces",
        "Initial Position of pieces",
        "Movement of Pieces",
        "Value of Pieces",
        "Rules",
        "Capture and Exchange",
        "Files, Ranks, Diagonals, Center",
        "Checkmate and Stalemate",
        "Special Rules – Castling, Pawn Promotion, and En Passant",
      ],
      schedule: "2 classes/week (1.5h each)",
      ageGroup: "6+ years",
      classSize: "8-10 students",
      colorClass: "text-blue-600",
      bgClass: "bg-blue-50/50",
      borderClass: "border-blue-100",
    },
    {
      title: "Beginner Level – 2",
      level: "Novice",
      duration: "3 Months",
      price: "₹15,000",
      students: "45+",
      rating: "4.8",
      icon: BookOpen,
      accent: "blue",
      description: "Builds on basics with a specific focus on elementary checkmates and simple tactics.",
      features: [
        "Elementary Checkmates",
        "King + Queen Vs King",
        "King + 2 Rooks Vs King",
        "King + Rook Vs King",
        "King + 2 Bishops Vs King",
        "Check Combination",
        "Checkmate in 1 move",
        "Checkmate in 2 move",
        "Pin (basic)",
        "Fork (basic)",
      ],
      schedule: "2 classes/week (1.5h each)",
      ageGroup: "6+ years",
      classSize: "8-10 students",
      colorClass: "text-blue-600",
      bgClass: "bg-blue-50/50",
      borderClass: "border-blue-100",
    },
    {
      title: "Intermediate Level – 1",
      level: "Tactical",
      duration: "4 Months",
      price: "₹20,000",
      students: "40+",
      rating: "4.8",
      icon: Target,
      accent: "emerald",
      description: "Introduces intermediate players to advanced tactical motifs and combinations.",
      features: [
        "Pin Tactics",
        "Absolute & Relative Pin",
        "Fork Variations",
        "Checkmate in 3 moves",
        "Checkmate in 4 moves",
        "Double Attack",
        "Discovered Check",
      ],
      schedule: "3 classes/week (2h each)",
      ageGroup: "8+ years",
      classSize: "6-8 students",
      colorClass: "text-emerald-600",
      bgClass: "bg-emerald-50/50",
      borderClass: "border-emerald-100",
    },
    {
      title: "Intermediate Level – 2",
      level: "Tactical",
      duration: "4 Months",
      price: "₹20,000",
      students: "40+",
      rating: "4.8",
      icon: Target,
      accent: "emerald",
      description: "Focuses on opening basics, center control, and piece development theory.",
      features: [
        "Opening Basics & Theory",
        "Center control & Development",
        "Coordination of pieces",
        "Opening – Giuoco Piano",
        "Checkmate in 3-4 moves",
        "Double Attack Patterns",
      ],
      schedule: "3 classes/week (2h each)",
      ageGroup: "8+ years",
      classSize: "6-8 students",
      colorClass: "text-emerald-600",
      bgClass: "bg-emerald-50/50",
      borderClass: "border-emerald-100",
    },
    {
      title: "Advanced Level – 1",
      level: "Competitive",
      duration: "6 Months",
      price: "₹30,000",
      students: "25+",
      rating: "4.9",
      icon: Trophy,
      accent: "indigo",
      description: "Intensive training for competitive players looking to enter the tournament circuit.",
      features: [
        "Types of Center Analysis",
        "Open vs Closed Centers",
        "Pawn Endgames Masterclass",
        "Space Advantage theory",
        "In depth analysis of Opening lines",
        "Prophylaxis",
        "Exploiting Advantage",
        "Knight Endgames",
        "Positional Sacrifices",
      ],
      schedule: "4 classes/week (2.5h each)",
      ageGroup: "12+ years",
      classSize: "4-6 students",
      colorClass: "text-indigo-600",
      bgClass: "bg-indigo-50/50",
      borderClass: "border-indigo-100",
    },
    {
      title: "Expert Level – Mastery",
      level: "Mastery",
      duration: "6 Months",
      price: "₹30,000",
      students: "20+",
      rating: "4.9",
      icon: Crown,
      accent: "amber",
      description: "Elite training for aspiring masters with focus on psychological discipline and tournament prep.",
      features: [
        "Elite Mental Conditioning",
        "Advanced Home Analysis",
        "Tournament Strategy Planning",
        "Refined Practice Discipline",
        "Master-level Homework",
      ],
      schedule: "4 classes/week (2.5h each)",
      ageGroup: "12+ years",
      classSize: "4-6 students",
      colorClass: "text-amber-600",
      bgClass: "bg-amber-50/50",
      borderClass: "border-amber-100",
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-slate-50 overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: `radial-gradient(#2B6CB0 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-1.5 rounded-full mb-6">
            <GraduationCap className="w-4 h-4 text-blue-600" />
            <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">Training Academy</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight mb-6">
            Our Academic <span className="text-blue-600">Curriculum</span>
          </h1>
          <p className="text-slate-500 text-lg font-medium leading-relaxed">
            From complete beginners to aspiring masters, our FIDE-certified structured path ensures consistent growth and technical mastery.
          </p>
        </div>
      </section>

      {/* Course Selection Tabs Style Section */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center gap-4">
          {["Beginner", "Intermediate", "Advanced", "Mastery"].map((lvl, i) => (
             <div key={i} className="flex items-center gap-3 px-6 py-3 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">{i+1}</span>
                <span className="text-sm font-bold text-slate-700 uppercase tracking-widest">{lvl}</span>
             </div>
          ))}
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {courses.map((course, index) => (
              <Card
                key={index}
                className={`relative flex flex-col bg-white border ${course.borderClass} rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] group`}
              >
                <div className={`h-2 w-full ${course.bgClass.replace('/50', '')} bg-blue-600`} />
                
                <CardContent className="p-8 md:p-10 flex flex-col h-full">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 ${course.bgClass} rounded-2xl flex items-center justify-center`}>
                        <course.icon className={`w-7 h-7 ${course.colorClass}`} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{course.title}</h3>
                        <Badge className={`mt-1 ${course.bgClass} ${course.colorClass} border-transparent text-[10px] uppercase font-black`}>
                          {course.level} Level
                        </Badge>
                      </div>
                    </div>
                    <div className="md:text-right">
                      <div className={`text-3xl font-black ${course.colorClass}`}>{course.price}</div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">One Time Fee</div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-500 font-medium leading-relaxed mb-8 border-l-4 border-slate-100 pl-4 italic">
                    {course.description}
                  </p>

                  {/* Meta Stats Pills */}
                  <div className="grid grid-cols-3 gap-3 mb-10">
                    {[
                      { icon: Clock, label: "Duration", val: course.duration },
                      { icon: Users, label: "Capacity", val: course.classSize },
                      { icon: Star, label: "Rating", val: course.rating }
                    ].map((stat, i) => (
                      <div key={i} className="bg-slate-50 p-3 rounded-2xl text-center">
                        <stat.icon className="w-4 h-4 mx-auto mb-1.5 text-slate-400" />
                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
                        <div className="text-xs font-black text-slate-900">{stat.val}</div>
                      </div>
                    ))}
                  </div>

                  {/* Features List */}
                  <div className="mb-10">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Curriculum Highlights</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                      {course.features.slice(0, expandedCourses[index] ? undefined : 6).map((feature, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <CheckCircle2 className={`w-4 h-4 ${course.colorClass} opacity-60 flex-shrink-0`} />
                          <span className="text-[11px] font-bold text-slate-700 uppercase tracking-tight leading-none">{feature}</span>
                        </div>
                      ))}
                    </div>
                    {course.features.length > 6 && (
                      <button 
                        onClick={() => toggleFeatures(index)}
                        className={`mt-4 text-xs font-black ${course.colorClass} hover:underline`}
                      >
                        {expandedCourses[index] ? "Show Less Topics" : `+${course.features.length - 6} more topics`}
                      </button>
                    )}
                  </div>

                  {/* Footer Action */}
                  <div className="mt-auto pt-8 border-t border-slate-50 flex flex-wrap gap-4">
                    <Link href="/contact" className="flex-1">
                      <Button className={`w-full h-12 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg transition-all flex items-center gap-2`}>
                        Enroll Now <ChevronRight className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Link href="/contact" className="flex-1">
                      <Button variant="outline" className="w-full h-12 border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50">
                        Enquire
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Courses Section - Dark Minimalist Accent */}
      <section className="py-24 bg-slate-950 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -mr-32 -mt-32" />
        
        <div className="container max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-6">Why Our Training Works</h2>
            <p className="text-slate-400 text-lg font-medium">Combining historical wisdom with modern analytical tools for unparalleled growth.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Users, title: "Intimate Batches", desc: "Maximum 10 students per class to ensure every board gets the coach's full attention." },
              { icon: Trophy, title: "Proven Track Record", desc: "Our students consistently reach FIDE ratings and national championship levels." },
              { icon: BookOpen, title: "Unified Curriculum", desc: "A progressive 12-level system that builds skills systematically without gaps." }
            ].map((f, i) => (
              <div key={i} className="p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-center">
                <f.icon className="w-12 h-12 mx-auto mb-6 text-blue-400" />
                <h3 className="text-xl font-bold mb-4">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white text-center px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight mb-6">Ready to Master <span className="text-blue-600">The Game?</span></h2>
          <p className="text-slate-500 text-lg font-medium mb-10 leading-relaxed">Join thousands of students who have transformed their cognitive skills through Bharat Chess Institute. Start your free trial today.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="h-14 px-10 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-xl shadow-blue-100">
                Book Free Trial Class
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="h-14 px-10 border-slate-200 text-slate-700 font-bold rounded-2xl hover:bg-slate-50">
                Talk to a Coach
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}