"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote, MessageSquare, Award, Users, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: "Jyothi Yadav",
      role: "Intermediate Player",
      rating: 5,
      content:
        "My daughter has improved tremendously since joining the academy. The instructors are patient, knowledgeable, and make learning chess fun and engaging.",
      image: "/jyothi.png",
      accent: "text-purple-600",
      bg: "bg-purple-50/50",
      border: "border-purple-100",
    },
    {
      id: 2,
      name: "Khilend Sahu",
      role: "Adult Beginner",
      rating: 5,
      content:
        "I started as a complete beginner and now I'm competing in local tournaments. The structured curriculum and personalized attention made all the difference.",
      image: "/khilend.png",
      accent: "text-blue-600",
      bg: "bg-blue-50/50",
      border: "border-blue-100",
    },
    {
      id: 3,
      name: "Arjun Biru",
      role: "Intermediate Player",
      rating: 5,
      content:
        "The online coaching sessions are fantastic! I can learn from expert coaches from the comfort of my home. My rating has increased by 300 points in 6 months.",
      image: "/arjun.png",
      accent: "text-emerald-600",
      bg: "bg-emerald-50/50",
      border: "border-emerald-100",
    },
    {
      id: 4,
      name: "Dandu Ravi",
      role: "Tournament Player",
      rating: 5,
      content:
        "The academy's focus on both tactical and strategic understanding has elevated my game to the next level. I recently won my first regional tournament!",
      image: "/dandu.png",
      accent: "text-rose-600",
      bg: "bg-rose-50/50",
      border: "border-rose-100",
    },
    {
      id: 5,
      name: "Krarjun gaud",
      role: "Parent of 8-year-old",
      rating: 5,
      content:
        "The coaches here understand how to work with young children. My son looks forward to every lesson and has developed excellent concentration skills.",
      image: "/gaud.png",
      accent: "text-indigo-600",
      bg: "bg-indigo-50/50",
      border: "border-indigo-100",
    },
    {
      id: 6,
      name: "Chandu Shekhar",
      role: "Student",
      rating: 5,
      content:
        "Never thought I could learn chess, but the patient instructors proved me wrong. Chess has become my favorite hobby and mental exercise.",
      image: "/andu.png",
      accent: "text-sky-600",
      bg: "bg-sky-50/50",
      border: "border-sky-100",
    },
  ];

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(#2B6CB0 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-1.5 rounded-full mb-4">
            <MessageSquare className="w-4 h-4 text-blue-600" />
            <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">Student Stories</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight mb-6">
            What Our <span className="text-blue-600">Community</span> Says
          </h2>
          <p className="text-slate-500 text-lg font-medium">
            Hear from our community of chess enthusiasts about their learning journey and achievements.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <Card
              key={t.id}
              className={`relative group ${t.bg} border ${t.border} rounded-[2rem] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-200/50`}
            >
              <CardContent className="p-8">
                {/* Floating Quote Icon */}
                <Quote className={`absolute top-6 right-8 w-12 h-12 ${t.accent} opacity-10`} />

                <div className="flex items-center gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 fill-current ${t.accent}`} />
                  ))}
                </div>

                <p className="text-slate-700 font-medium leading-relaxed italic mb-8 relative z-10">
                  "{t.content}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                    <Image
                      src={t.image || "/placeholder.svg"}
                      alt={t.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className={`text-xs font-bold uppercase tracking-widest ${t.accent} opacity-80`}>
                      {t.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Success Stories Footer Box */}
        <div className="mt-24 relative">
          <div className="bg-slate-900 rounded-[3rem] p-8 md:p-12 text-white overflow-hidden relative">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -mr-32 -mt-32" />
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="max-w-xl text-center lg:text-left">
                <h3 className="text-3xl font-black mb-4">Join Our Success Stories</h3>
                <p className="text-slate-400 text-lg font-medium leading-relaxed">
                  Whether you're a complete beginner or a tournament player, we provide the perfect environment for growth.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 shrink-0">
                <div className="text-center lg:text-left">
                  <div className="text-4xl font-black text-blue-400">500+</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">Happy Students</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-4xl font-black text-emerald-400">95%</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">Satisfaction</div>
                </div>
                <div className="hidden md:block text-center lg:text-left">
                  <div className="text-4xl font-black text-amber-400">50+</div>
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">Tournament Winners</div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 flex justify-center lg:justify-start">
               <button className="px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl hover:bg-blue-50 transition-colors flex items-center gap-2">
                 Get Started Today
                 <CheckCircle2 className="w-5 h-5 text-blue-600" />
               </button>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}