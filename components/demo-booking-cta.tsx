"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Clock, Star, Users, Phone, ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";

export function DemoBookingCTA() {
  const benefits = [
    {
      icon: BookOpen,
      title: "Personalized Assessment",
      description: "Get a comprehensive evaluation of your current chess level and skills.",
      accent: "text-blue-600",
      bg: "bg-blue-50/50",
      iconBg: "bg-blue-100",
    },
    {
      icon: Users,
      title: "Meet Your Coach",
      description: "Connect with one of our experienced instructors matching your style.",
      accent: "text-purple-600",
      bg: "bg-purple-50/50",
      iconBg: "bg-purple-100",
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description: "Choose times that work best for you, including evenings and weekends.",
      accent: "text-rose-600",
      bg: "bg-rose-50/50",
      iconBg: "bg-rose-100",
    },
    {
      icon: Star,
      title: "Customized Roadmap",
      description: "Receive a tailored roadmap to improve your chess skills effectively.",
      accent: "text-emerald-600",
      bg: "bg-emerald-50/50",
      iconBg: "bg-emerald-100",
    },
  ];

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 skew-x-12 translate-x-1/4 pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-1.5 rounded-full mb-6">
            <Sparkles className="w-3.5 h-3.5 text-blue-600 fill-blue-600" />
            <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">Start Your Journey</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight mb-6">
            Ready to Master <span className="text-blue-600">The Board?</span>
          </h2>
          <p className="text-slate-500 text-lg font-medium leading-relaxed mb-10">
            Book a free demo lesson today and discover how our expert instructors can help you transform your game.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold h-14 px-10 rounded-2xl shadow-xl shadow-blue-100 transition-all hover:-translate-y-1"
              >
                Book Free Demo Lesson
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <a href="tel:+919864646481" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full border-2 border-slate-200 text-slate-700 hover:bg-slate-50 font-bold h-14 px-10 rounded-2xl transition-all"
              >
                <Phone className="mr-2 w-4 h-4 text-blue-600" />
                +91 9864646481
              </Button>
            </a>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className={`group p-8 rounded-[2rem] ${benefit.bg} border border-transparent hover:border-white hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500`}
            >
              <div className={`w-12 h-12 rounded-2xl ${benefit.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <benefit.icon className={`h-6 w-6 ${benefit.accent}`} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {benefit.name}
                {benefit.title}
              </h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="relative bg-slate-900 rounded-[3rem] p-8 md:p-12 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -mr-32 -mt-32" />
          
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-black text-white text-center mb-12">
              The Demo Experience
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  step: "01",
                  title: "Skill Assessment",
                  description: "We'll evaluate your current chess knowledge and playing strength.",
                },
                {
                  step: "02",
                  title: "Interactive Lesson",
                  description: "Experience our unique methodology with a live sample lesson.",
                },
                {
                  step: "03",
                  title: "Learning Plan",
                  description: "Get a personalized roadmap for your chess improvement journey.",
                },
              ].map((item) => (
                <div key={item.step} className="relative flex flex-col items-center text-center group">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:border-blue-500 transition-all duration-300">
                    <span className="text-xl font-black text-white">{item.step}</span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-3">{item.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Note */}
        <p className="mt-12 text-center text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">
          No Commitment Required • 100% Free Session • FIDE Certified Mentors
        </p>
      </div>
    </section>
  );
}