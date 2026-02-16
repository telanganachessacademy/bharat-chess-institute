"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calendar,
  Clock,
  Search,
  Eye,
  Heart,
  BookOpen,
  Filter,
  ChevronRight,
} from "lucide-react";
import { format } from "date-fns";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Image from "next/image";

export default function BlogsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const blogPosts = [
    {
      id: 1,
      title: "Chess Pieces: Understanding Their Powers and Movements",
      content: `
# Chess Pieces

Each piece in chess has its own unique powers. To become great at chess you must understand these powers and how they can be used to win the game. For each individual chess piece we will look at the starting position, movements, notation, general overview, and some additional pro tips to speed up the learning curve.

There are 6 unique chess pieces. They are:
- King
- Rook
- Bishop
- Queen
- Knight
- Pawn

## The King
The king is the piece with a cross at the top. This may not be the most powerful piece in chess, but it certainly is the most important. If you lose your king, you have lost the game.

### Movement
The king can move one square in any direction. It can’t jump over material so at the start of a chess game there are no legal moves for the king to make since it is surrounded by other pieces.

## The Rook
The rook is the piece that looks like a castle. This is a very strong piece, also referred to as a major piece, and is outranked only by queen.
      `,
      author: "Tejavath Naresh",
      authorImage: "/naresh.jpg",
      date: "2025-09-10",
      readTime: "12 min read",
      category: "basics",
      tags: ["Chess Pieces", "Beginner", "Rules"],
      image: "https://www.shutterstock.com/image-photo/chess-pieces-arranged-on-chessboard-600nw-1994555414.jpg",
      views: 1500,
      likes: 120,
    },
  ];

  const categories = [
    { id: "all", name: "All Articles", count: blogPosts.length },
    {
      id: "basics",
      name: "Basics",
      count: blogPosts.filter((p) => p.category === "basics").length,
    },
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-slate-50 overflow-hidden">
        {/* Subtle Pattern */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: `radial-gradient(#2B6CB0 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100/50 px-4 py-1.5 rounded-full mb-6">
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">Knowledge Base</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight mb-6">
            Chess <span className="text-blue-600">Insights</span>
          </h1>
          <p className="text-slate-500 text-lg font-medium leading-relaxed">
            Expert articles, strategic guides, and the latest chess wisdom from our FIDE-certified coaches.
          </p>
        </div>
      </section>

      {/* Discovery & Filter Bar */}
      <section className="sticky top-20 z-30 bg-white/80 backdrop-blur-md border-y border-slate-100 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            <div className="flex-1 relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="Search articles, strategies, rules..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-11 h-12 bg-slate-50 border-transparent focus:bg-white focus:ring-2 focus:ring-blue-100 rounded-xl transition-all"
              />
            </div>

            <div className="flex items-center gap-3 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
                    selectedCategory === category.id
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                    : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <article
                key={post.id}
                className="animate-in fade-in slide-in-from-bottom-10 duration-700"
              >
                {/* Featured Image */}
                <div className="relative aspect-[16/9] rounded-[2.5rem] overflow-hidden mb-10 shadow-2xl shadow-slate-200">
                   <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                   />
                   <div className="absolute top-6 left-6">
                      <Badge className="bg-white/90 backdrop-blur-md text-blue-600 font-black uppercase text-[10px] tracking-widest px-4 py-2 border-0 shadow-sm">
                        {post.category}
                      </Badge>
                   </div>
                </div>

                {/* Article Header */}
                <header className="mb-10">
                  <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-6 leading-[1.1]">
                    {post.title}
                  </h2>
                  
                  <div className="flex flex-wrap items-center gap-6 pb-8 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden border border-slate-100">
                        <img src={post.authorImage} alt={post.author} className="object-cover" />
                      </div>
                      <span className="font-bold text-slate-900 text-sm">{post.author}</span>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {format(new Date(post.date), "MMM dd, yyyy")}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5" />
                        {post.views}
                      </span>
                    </div>
                  </div>
                </header>

                {/* Markdown Content Styling */}
                <div className="prose prose-slate prose-lg max-w-none 
                  prose-headings:text-slate-900 prose-headings:font-black prose-headings:tracking-tight
                  prose-p:text-slate-600 prose-p:leading-relaxed
                  prose-li:text-slate-600 prose-strong:text-slate-900
                  prose-img:rounded-[2rem] prose-img:shadow-xl
                  mb-12"
                >
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {post.content}
                  </ReactMarkdown>
                </div>

                {/* Footer Tags */}
                <div className="flex flex-wrap gap-2 pt-8 border-t border-slate-50">
                  {post.tags.map((tag, index) => (
                    <span key={index} className="px-3 py-1 bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-widest rounded-lg">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Engagement */}
                <div className="mt-10 flex justify-center">
                   <Button variant="outline" className="rounded-full gap-2 px-8 font-bold border-slate-200 hover:bg-slate-50 transition-all">
                      <Heart className="w-4 h-4 text-rose-500" />
                      Appreciate Article ({post.likes})
                   </Button>
                </div>
              </article>
            ))
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-slate-200" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">No articles found</h3>
              <p className="text-slate-500">Try adjusting your search terms or filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-20 bg-slate-950">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-black text-white mb-4">Level Up Your Knowledge</h3>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">Get expert chess tips and tournament updates delivered directly to your inbox weekly.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input placeholder="Enter your email" className="h-12 bg-white/5 border-white/10 text-white rounded-xl focus:ring-blue-600" />
            <Button className="h-12 bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 rounded-xl">Subscribe</Button>
          </div>
        </div>
      </section>
    </div>
  );
}