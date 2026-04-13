"use client";

import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container-inner py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* About */}
        <div>
          <Link href="/" className="flex items-center gap-2 mb-6">
            <div className="bg-primary text-white p-2 rounded-lg font-bold text-xl tracking-tight leading-none">
              AC
            </div>
            <div className="font-extrabold text-2xl tracking-tighter text-white">
              HI-TECH
            </div>
          </Link>
          <p className="text-slate-400 mb-6 leading-relaxed">
            Premium HVAC solutions in Bengaluru. From sales of top brands to expert installation, repair, and AMC services.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
          <ul className="space-y-3">
            {["Home", "About Us", "Services", "Products", "Contact"].map((item) => (
              <li key={item}>
                <Link href={`/${item.toLowerCase().replace(" ", "-")}`} className="hover:text-primary transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-6">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="text-primary mt-1 shrink-0" size={20} />
              <span>Shop No: 2, GR Home's, 207, 4th Cross Rd,<br/>KSRP Quarters, Opp Rayasandra,<br/>Bengaluru, Karnataka 560100</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-primary shrink-0" size={20} />
              <a href="tel:+919876543210" className="hover:text-white">+91 98765 43210</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-primary shrink-0" size={20} />
              <a href="mailto:info@achitecg.com" className="hover:text-white">info@achitecg.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} AC HI-TECH. All rights reserved.</p>
      </div>
    </footer>
  );
}
