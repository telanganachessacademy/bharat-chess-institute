"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar, Clock, MapPin, Trophy, Users, Zap, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";

export function EventsPreview() {
  const upcomingEvents = [
    {
      id: 1,
      title: "Monthly Chess Tournament",
      day: "15",
      month: "OCT",
      time: "10:00 AM - 6:00 PM",
      location: "Main Academy Hall",
      type: "Tournament",
      participants: "32 players",
      icon: Trophy,
      description: "Compete against fellow enthusiasts in our monthly tournament with exciting prizes.",
      accent: "blue",
      colorClass: "text-blue-600",
      bgClass: "bg-blue-50",
    },
    {
      id: 2,
      title: "Beginner's Workshop",
      day: "20",
      month: "OCT",
      time: "2:00 PM - 4:00 PM",
      location: "Training Room A",
      type: "Workshop",
      participants: "15 students",
      icon: Users,
      description: "A foundational session covering opening principles and basic endgame tactics.",
      accent: "purple",
      colorClass: "text-purple-600",
      bgClass: "bg-purple-50",
    },
    {
      id: 3,
      title: "Grandmaster Masterclass",
      day: "05",
      month: "NOV",
      time: "11:00 AM - 1:00 PM",
      location: "Conference Hall",
      type: "Masterclass",
      participants: "50 attendees",
      icon: Zap,
      description: "In-depth strategic analysis session hosted by an International FIDE Master.",
      accent: "emerald",
      colorClass: "text-emerald-600",
      bgClass: "bg-emerald-50",
    },
  ];

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(#2B6CB0 1px, transparent 1px)`, backgroundSize: '30px 30px' }} />

      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-1.5 rounded-full mb-4">
              <Calendar className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">Event Calendar</span>
            </div>
            <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">
              Upcoming <span className="text-blue-600">Encounters</span>
            </h2>
          </div>
          <Link href="/events">
            <Button variant="ghost" className="text-blue-600 font-bold hover:bg-blue-50 group">
              View All Events 
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingEvents.map((event) => {
            const IconComponent = event.icon;
            return (
              <div
                key={event.id}
                className="group relative bg-white border border-slate-100 rounded-[2.5rem] p-2 transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-2"
              >
                <div className="p-6">
                  {/* Top: Date and Type */}
                  <div className="flex justify-between items-start mb-8">
                    <div className="flex flex-col items-center justify-center w-16 h-16 bg-slate-900 rounded-2xl text-white">
                      <span className="text-xl font-black leading-none">{event.day}</span>
                      <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">{event.month}</span>
                    </div>
                    <div className={`px-4 py-1.5 rounded-full ${event.bgClass} ${event.colorClass} text-[10px] font-black uppercase tracking-widest flex items-center gap-2`}>
                      <IconComponent className="w-3 h-3" />
                      {event.type}
                    </div>
                  </div>

                  {/* Body: Title and Description */}
                  <div className="mb-8">
                    <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-slate-500 text-sm font-medium leading-relaxed line-clamp-2">
                      {event.description}
                    </p>
                  </div>

                  {/* Details List */}
                  <div className="space-y-3 mb-8 border-t border-slate-50 pt-6">
                    <div className="flex items-center gap-3 text-slate-600">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span className="text-xs font-bold uppercase tracking-tight">{event.time}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span className="text-xs font-bold uppercase tracking-tight">{event.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600">
                      <Users className="w-4 h-4 text-slate-400" />
                      <span className="text-xs font-bold uppercase tracking-tight">{event.participants} registered</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <Link href="/contact" className="block">
                    <Button className="w-full bg-slate-900 hover:bg-blue-600 text-white font-bold h-12 rounded-xl transition-all duration-300">
                      Register Now
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Social Proof */}
        <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-4 text-slate-400">
           <p className="text-sm font-medium italic">Over 1,200 players have participated in our events this year.</p>
           <div className="hidden md:block w-1.5 h-1.5 rounded-full bg-slate-200" />
           <p className="text-sm font-bold text-blue-600 uppercase tracking-widest">Join the community</p>
        </div>
      </div>
    </section>
  );
}