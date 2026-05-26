"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser"; // Ensure you've run: npm install @emailjs/browser
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  Globe,
  HelpCircle,
  Loader2,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiryType: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const inquiryTypes = [
    "General Information",
    "Course Enrollment",
    "Private Coaching",
    "Tournament Registration",
    "Workshop Booking",
    "Partnership Inquiry",
  ];

  const faqs = [
    { question: "What age groups do you accept?", answer: "We welcome all aspiring players from age 4 and above, with specialized curriculum for different maturity levels." },
    { question: "Do you offer trial classes?", answer: "Yes, we provide a free 30-minute assessment and trial session for all new students." },
    { question: "What are your class timings?", answer: "We offer flexible batches including early mornings, afternoons, and late evenings to accommodate school and work schedules." },
    { question: "Do you provide online coaching?", answer: "Absolutely. Our online portal uses professional FIDE-certified tools for an interactive board experience." },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    // FIXED CREDENTIALS
    const SERVICE_ID = "service_277ip99"; 
    const TEMPLATE_ID = "template_s9g6lti";
    const PUBLIC_KEY = "TSfE8gYMWCMjb7G4h";

    // PROTECTING YOUR FIXED STRUCTURE:
    // We bundle the source info inside the message body so your template variables don't break.
    const customizedMessage = `
INQUIRY TYPE: ${formData.inquiryType}
SITE SOURCE: Bharat Chess Institute
------------------------------------------
MESSAGE:
${formData.message}
    `;

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      inquiry_type: formData.inquiryType,
      message: customizedMessage,
    };

    try {
      const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      if (result.status === 200) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", phone: "", subject: "", message: "", inquiryType: "" });
        setTimeout(() => setIsSubmitted(false), 5000);
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("Error sending message. Please try again later.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-slate-50 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: `radial-gradient(#2B6CB0 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-1.5 rounded-full mb-6">
            <Globe className="w-3.5 h-3.5 text-blue-600" />
            <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">Connect With Us</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight mb-6">
            Contact our <span className="text-blue-600">Institute</span>
          </h1>
          <p className="text-slate-500 text-lg font-medium leading-relaxed">
            Ready to start your chess journey? Our administrative team is here to guide you through enrollment and scheduling.
          </p>
        </div>
      </section>

      {/* Main Contact Area */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Side: Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">How to Reach Us</h2>
              <p className="text-slate-500 font-medium mb-10">Visit our campus or connect via digital channels for immediate assistance.</p>
            </div>

            <div className="grid gap-4">
              {[
                { icon: MapPin, title: "Campus Location", detail: "Road No 2, Alkapuri, Kothapet, Hyderabad", color: "blue" },
                { icon: Phone, title: "Call/WhatsApp", detail: "+91-9864646481", color: "emerald" },
                { icon: Mail, title: "Official Email", detail: "bharatchessinstitute@gmail.com", color: "purple" },
                { icon: Clock, title: "Institute Hours", detail: "Mon-Sun: 10 AM to 8 PM", color: "amber" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-5 p-5 rounded-[1.5rem] border border-slate-100 bg-white hover:shadow-xl hover:shadow-slate-100 transition-all group">
                  <div className={`w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-5 h-5 text-slate-400" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{item.title}</h4>
                    <p className="text-sm font-bold text-slate-900 tracking-tight">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
              <iframe
                title="Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.8902674607427!2d78.50310917499912!3d17.322055904365462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9992786f1711%3A0xc2a03126f2eff5c4!2s11-13-75%20Road%20No%202%2C%20Alkapuri%2C%20Kothapet%2C%20Hyderabad%2C%20Telangana%20500035!5e0!3m2!1sen!2sin!4v1694871600000!5m2!1sen!2sin"
                className="w-full h-full grayscale-[0.2] contrast-[1.1]"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:col-span-7">
            <Card className="rounded-[2.5rem] border-slate-100 shadow-[0_20px_60px_rgba(0,0,0,0.05)] overflow-hidden">
              <div className="h-2 bg-blue-600" />
              <CardContent className="p-8 md:p-12">
                {isSubmitted ? (
                  <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
                    <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-emerald-600" />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 mb-2">Message Received!</h3>
                    <p className="text-slate-500">One of our coaches will contact you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Full Name</Label>
                        <Input required disabled={isSending} value={formData.name} onChange={e => handleInputChange("name", e.target.value)} 
                               className="h-12 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Email Address</Label>
                        <Input required disabled={isSending} type="email" value={formData.email} onChange={e => handleInputChange("email", e.target.value)} 
                               className="h-12 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Phone Number</Label>
                        <Input disabled={isSending} value={formData.phone} onChange={e => handleInputChange("phone", e.target.value)} 
                               className="h-12 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Inquiry Type</Label>
                        <Select disabled={isSending} onValueChange={v => handleInputChange("inquiryType", v)}>
                          <SelectTrigger className="h-12 bg-slate-50 border-transparent rounded-xl">
                            <SelectValue placeholder="Select Category" />
                          </SelectTrigger>
                          <SelectContent>
                            {inquiryTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Your Message</Label>
                      <Textarea required disabled={isSending} rows={5} value={formData.message} onChange={e => handleInputChange("message", e.target.value)} 
                                className="bg-slate-50 border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all p-4 resize-none" />
                    </div>

                    <Button disabled={isSending} type="submit" className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-100 transition-all flex items-center justify-center gap-2">
                      {isSending ? (
                        <><Loader2 className="w-4 h-4 animate-spin" /> Processing...</>
                      ) : (
                        <>Submit Application <Send className="w-4 h-4" /></>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100/50 px-4 py-1.5 rounded-full mb-4">
              <HelpCircle className="w-4 h-4 text-blue-600" />
              <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">Support Center</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm transition-all hover:border-blue-100">
                <div className="flex gap-4">
                  <span className="font-black text-blue-600">Q.</span>
                  <h3 className="font-bold text-slate-900 mb-2">{faq.question}</h3>
                </div>
                <div className="flex gap-4 mt-2 pl-2">
                  <span className="font-black text-slate-300">A.</span>
                  <p className="text-slate-500 font-medium leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
