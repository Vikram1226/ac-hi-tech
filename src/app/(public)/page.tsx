"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Star, MessageSquare } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { submitLead } from "@/app/actions/leads";

export default function HomePage() {
  const [formStatus, setFormStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLeadSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      service: formData.get("service") as string,
    };

    try {
      const result = await submitLead(data);
      if (result.success) {
        setFormStatus("Thank you! We will contact you shortly.");
      } else {
        setFormStatus("Something went wrong. Please try again.");
      }
    } catch {
      setFormStatus("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setFormStatus(null), 5000);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[90vh] bg-slate-900 flex items-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/images/hero.jpg"
            alt="Happy family enjoying cool AC comfort at home"
            fill
            className="object-cover opacity-30 select-none"
            priority
          />
        </div>
        <div className="container-inner relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1 rounded-full bg-primary/20 text-blue-300 text-sm font-semibold mb-6 border border-primary/30 tracking-wide">
              TOP RATED HVAC COMPANY
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Affordable AC Sales & <span className="text-primary-light text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-blue-300">Service</span> in Bengaluru
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-lg leading-relaxed">
              Expert technicians, premium brands, and trusted service for homes and corporate spaces out of Rayasandra, Bengaluru.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="tel:+919876543210"
                className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-lg font-bold text-lg transition-transform hover:scale-105 shadow-xl shadow-accent/20"
              >
                Call Now
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-lg font-bold text-lg transition-transform hover:scale-105 shadow-xl flex items-center gap-2"
              >
                <MessageSquare size={20} className="fill-white" />
                WhatsApp Us
              </a>
            </div>
            
            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-slate-900 bg-slate-400 flex items-center justify-center text-xs font-bold text-white overflow-hidden relative">
                    <Image 
                      src={`https://i.pravatar.cc/100?img=${i+10}`} 
                      alt="user" 
                      width={100} 
                      height={100} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-yellow-500 mb-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm font-medium text-slate-300">Over 500+ Happy Customers</p>
              </div>
            </div>
          </motion.div>

          {/* Lead Gen Form */}
          <motion.div
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl shadow-2xl"
          >
             <h3 className="text-2xl font-bold text-white mb-2">Request a Quote</h3>
             <p className="text-slate-300 mb-6">Fast response guaranteed.</p>
             <form className="space-y-4" onSubmit={handleLeadSubmit}>
                <div>
                  <input name="name" type="text" placeholder="Your Name" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light transition-all" />
                </div>
                <div>
                  <input name="phone" type="tel" placeholder="Phone Number" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light transition-all" />
                </div>
                <div>
                  <select name="service" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white [&>option]:text-slate-900 focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light transition-all cursor-pointer">
                    <option value="" disabled selected className="text-slate-400">Select Service</option>
                    <option value="installation">AC Installation</option>
                    <option value="repair">AC Repair & Gas Filling</option>
                    <option value="amc">Annual Maintenance Contract (AMC)</option>
                    <option value="vrv">VRV / VRF Systems</option>
                  </select>
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary-light text-white font-bold py-4 rounded-lg transition-colors mt-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? "Sending..." : "Get Free Estimate"}
                </button>
                {formStatus && (
                  <p className="text-green-400 text-sm mt-3 text-center animate-fade-in">{formStatus}</p>
                )}
             </form>
          </motion.div>
        </div>
      </section>

      {/* Brand Strip */}
      <section className="border-y border-slate-200 bg-white py-10 overflow-hidden relative flex flex-col justify-center">
        <h3 className="text-center text-sm font-bold tracking-widest text-slate-400 mb-8 uppercase">Authorized Partners & Brands We Service</h3>
        <div className="flex gap-16 animate-[slide_30s_linear_infinite] whitespace-nowrap min-w-full justify-center opacity-60 grayscale hover:grayscale-0 transition-all cursor-default">
          {['Daikin', 'Mitsubishi Heavy Duty', 'O General', 'LG', 'Samsung', 'Hitachi', 'Blue Star', 'Voltas'].map((brand, i) => (
             <div key={i} className="text-2xl font-extrabold text-slate-800 tracking-tighter shrink-0 mx-8">
               {brand}
             </div>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-slate-50">
        <div className="container-inner">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900">Professional HVAC Services</h2>
            <p className="text-slate-600 text-lg">We provide end-to-end commercial and residential air conditioning solutions engineered for comfort and efficiency.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "AC Installation", desc: "Expert fitting of split, window, and cassette AC units." },
              { title: "AC Repair & Service", desc: "Gas refilling, part replacements, and general servicing." },
              { title: "VRV / VRF Systems", desc: "Advanced central air solutions for large buildings." },
              { title: "Annual Contracts (AMC)", desc: "Cost-effective plans for year-round worry-free operation." }
            ].map((srv, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:border-primary/20 hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-primary/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white text-primary transition-colors">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{srv.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-6">{srv.desc}</p>
                <Link href="/services" className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  Learn more &rarr;
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="container-inner grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900 leading-tight">Why Bengaluru Businesses & Homes Trust AC HI-TECH</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                With years of expertise, we bring you unmatched quality in AC sales and maintenance. We focus on transparent pricing, technical excellence, and rapid response times.
              </p>
              <ul className="space-y-4">
                {["Certified & Experienced Technicians", "100% Genuine Spare Parts", "Fixed & Transparent Pricing", "Same-Day Service in select areas"].map((point, i) => (
                  <li key={i} className="flex items-center gap-3 text-lg font-medium text-slate-800">
                    <CheckCircle2 className="text-accent shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-2xl overflow-hidden h-[500px] shadow-2xl">
               <div className="absolute inset-0 bg-gradient-to-tr from-primary to-blue-400 opacity-90 mix-blend-multiply flex items-center justify-center z-10">
                 <div className="text-center text-white p-8">
                    <p className="text-6xl font-extrabold mb-2 text-white">18+</p>
                    <p className="text-2xl font-bold text-blue-100">Years Experience</p>
                    <p className="text-sm text-blue-200 mt-1">Since 2008</p>
                 </div>
               </div>
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
            </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slide {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-250px * 8)); }
        }
      `}} />
    </>
  );
}
