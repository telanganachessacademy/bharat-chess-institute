"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight, Camera, Trophy, Users, BookOpen, Grid3X3, LayoutGrid, Sparkles, Badge } from "lucide-react"
import { Button } from "@/components/ui/button"

const galleryCategories = [
  { id: "all", name: "All Photos", icon: Camera, accent: "blue" },
  { id: "tournaments", name: "Tournaments", icon: Trophy, accent: "amber" },
  { id: "certificate", name: "Certificates", icon: Users, accent: "emerald" },
  { id: "events", name: "Events", icon: BookOpen, accent: "indigo" },
]

const galleryImages = [
  {
    id: 1,
    src: "/gallery-1.jpg",
    alt: "Chess Tournament 2024",
    category: "tournaments",
    title: "Organising Tournaments",
    description: "Our students competing in the championship circuit.",
  },
  {
    id: 2,
    src: "/gallery-2.jpg",
    alt: "Beginner Chess Class",
    category: "tournaments",
    title: "Tournaments",
    description: "Young minds learning the mastery of chess.",
  },
  {
    id: 3,
    src: "/gallery-3.jpg",
    alt: "Chess Workshop",
    category: "tournaments",
    title: "Inhouse Tournaments",
    description: "Advanced strategy inhouse sessions.",
  },
  {
    id: 4,
    src: "/certificate-1.jpg",
    alt: "Youth Tournament",
    category: "certificate",
    title: "Fide Arbiter",
    description: "Tejavath Naresh Sir - Certification",
  },
  {
    id: 5,
    src: "/certificate-2.jpeg",
    alt: "Advanced Chess Class",
    category: "certificate",
    title: "Certification",
    description: "Professional Coaching Credentials",
  },
  {
    id: 6,
    src: "/certificate-3.jpeg",
    alt: "Chess Seminar",
    category: "certificate",
    title: "National Arbiter",
    description: "Tejavath Naresh Sir - Accreditation",
  },
  {
    id: 7,
    src: "/academy.jpeg",
    alt: "School Tournament",
    category: "events",
    title: "School Championship",
    description: "Inter-School competitive finals.",
  },
  {
    id: 8,
    src: "/certificate.jpg",
    alt: "School Tournament",
    category: "certificate",
    title: "Arena International Master",
    description: "Professional Master Title Certification",
  }
]

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[0] | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [viewMode, setViewMode] = useState<"grid" | "masonry">("grid")

  const filteredImages =
    selectedCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory)

  const openLightbox = (image: typeof galleryImages[0]) => {
    setSelectedImage(image)
    setCurrentImageIndex(filteredImages.findIndex((img) => img.id === image.id))
  }

  const closeLightbox = () => setSelectedImage(null)

  const nextImage = () => {
    const nextIndex = (currentImageIndex + 1) % filteredImages.length
    setCurrentImageIndex(nextIndex)
    setSelectedImage(filteredImages[nextIndex])
  }

  const prevImage = () => {
    const prevIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length
    setCurrentImageIndex(prevIndex)
    setSelectedImage(filteredImages[prevIndex])
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-slate-50 overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: `radial-gradient(#2B6CB0 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

        <div className="container max-w-4xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-1.5 rounded-full mb-6">
            <Sparkles className="w-3.5 h-3.5 text-blue-600 fill-blue-600" />
            <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">Institute Archive</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight mb-6">
            Chess <span className="text-blue-600">Gallery</span>
          </h1>
          <p className="text-slate-500 text-lg font-medium leading-relaxed">
            Capturing the moments of strategic triumph, academic milestones, and competitive excellence.
          </p>
        </div>
      </section>

      {/* Gallery Controls Bar */}
      <section className="sticky top-20 z-30 bg-white/80 backdrop-blur-md border-y border-slate-100 py-4">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3">
              {galleryCategories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-widest transition-all ${
                    selectedCategory === cat.id
                      ? "bg-slate-900 text-white shadow-lg"
                      : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-100">
              <button 
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-all ${viewMode === "grid" ? "bg-white shadow-sm text-blue-600" : "text-slate-400"}`}
              >
                <Grid3X3 size={18} />
              </button>
              <button 
                onClick={() => setViewMode("masonry")}
                className={`p-2 rounded-lg transition-all ${viewMode === "masonry" ? "bg-white shadow-sm text-blue-600" : "text-slate-400"}`}
              >
                <LayoutGrid size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Gallery Display */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            layout
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                : "columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8"
            }
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group cursor-pointer break-inside-avoid"
                onClick={() => openLightbox(image)}
              >
                <div className="relative overflow-hidden rounded-[2rem] bg-slate-50 border border-slate-100 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className={`w-full object-cover transition-transform duration-700 ${
                      viewMode === "grid" ? "aspect-square" : "h-auto"
                    } group-hover:scale-110`}
                  />
                  
                  {/* Subtle Label Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-6 left-6 right-6">
                      <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">{image.category}</p>
                      <h3 className="text-white font-bold tracking-tight">{image.title}</h3>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Refined Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 p-6 backdrop-blur-md"
            onClick={closeLightbox}
          >
            <div className="relative max-w-6xl w-full flex flex-col items-center" onClick={e => e.stopPropagation()}>
              
              <div className="relative w-full aspect-video rounded-[3rem] overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="max-w-full max-h-full object-contain"
                />
              </div>

              {/* Controls */}
              <button onClick={closeLightbox} className="absolute -top-12 right-0 text-white/60 hover:text-white transition-colors">
                <X size={32} />
              </button>

              <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all">
                <ChevronLeft size={24} />
              </button>

              <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all">
                <ChevronRight size={24} />
              </button>

              {/* Caption */}
              <div className="mt-8 text-center max-w-2xl">
                <Badge className="bg-blue-600 text-white uppercase text-[10px] px-3 py-1 mb-4 border-0">
                  {selectedImage.category}
                </Badge>
                <h3 className="text-3xl font-black text-white mb-2 tracking-tight">{selectedImage.title}</h3>
                <p className="text-slate-400 font-medium">{selectedImage.description}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}