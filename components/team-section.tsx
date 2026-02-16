"use client";

import { Card } from "@/components/ui/card";
import { Star, Award, CheckCircle2, BadgeCheck } from "lucide-react";
import Image from "next/image";

export function TeamSection() {
  const teamMembers = [
    {
      name: "Tejaswin Naresh",
      title: "FIDE Instructor & Chess Coach",
      rating: "FIDE Rated",
      image: "/professional-chess-coach-male-instructor.jpg",
      achievements: ["State Champion", "FIDE Instructor", "10+ Years Experience"],
    },
    {
      name: "Tejaswin Aruna",
      title: "FIDE Rated Player & Coach",
      rating: "FIDE Rated",
      image: "/professional-chess-coach-female-instructor.jpg",
      achievements: ["Tournament Winner", "Expert Strategist", "8+ Years Experience"],
    },
    {
      name: "Ranghunathan K S",
      title: "International FIDE Rated",
      rating: "International FIDE",
      image: "/international-chess-master-coach.jpg",
      achievements: ["International Player", "Master Level", "15+ Years Experience"],
    },
    {
      name: "Kethavath Lokesh",
      title: "International FIDE Rated",
      rating: "International FIDE",
      image: "/chess-grandmaster-coach-instructor.jpg",
      achievements: ["International Master", "Tournament Director", "12+ Years Experience"],
    },
  ];

  return (
    <section id="team" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-1.5 rounded-full mb-4">
            <Award className="w-4 h-4 text-blue-600" />
            <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">World-Class Mentorship</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
            Meet Our <span className="text-blue-600">Expert Coaches</span>
          </h2>
          <p className="text-slate-500 text-lg font-medium leading-relaxed">
            Learn from FIDE-certified professionals and international rated players dedicated to your growth.
          </p>
        </div>

        {/* Coaches Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-[2rem] p-4 border border-slate-200 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden mb-6 bg-slate-100">
                <Image
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Floating Rating Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5">
                  <BadgeCheck className="w-3.5 h-3.5 text-blue-600" />
                  <span className="text-[10px] font-black text-slate-900 uppercase tracking-tight">
                    {member.rating}
                  </span>
                </div>
              </div>

              {/* Coach Details */}
              <div className="px-2 pb-4">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {member.name}
                  </h3>
                </div>
                <p className="text-sm font-semibold text-slate-500 mb-6 italic">
                  {member.title}
                </p>

                {/* Achievements List */}
                <div className="space-y-3 pt-4 border-t border-slate-50">
                  {member.achievements.map((achievement, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-5 h-5 bg-blue-50 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-3 h-3 text-blue-600" />
                      </div>
                      <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">
                        {achievement}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subtle hover accent */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-blue-600 rounded-t-full opacity-0 group-hover:opacity-100 transition-all" />
            </div>
          ))}
        </div>

        {/* CTA Footer */}
        <div className="mt-16 text-center">
          <p className="text-slate-400 font-medium text-sm">
            Interested in personal 1-on-1 coaching? 
            <a href="#contact" className="ml-2 text-blue-600 font-bold hover:underline">
              Enquire Now →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}