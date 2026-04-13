import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      <section className="bg-primary pt-32 pb-20 text-white border-b-8 border-accent">
        <div className="container-inner text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">About AC HI-TECH</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">Providing superior HVAC solutions to Bengalurians with pride and passion.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-inner grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Story</h2>
            <p className="text-slate-600 mb-4 leading-relaxed">
              Founded on the principles of trust and engineering excellence, AC HI-TECH has grown from a small shop in Rayasandra into a trusted HVAC partner for both commercial buildings and residential homes across Bengaluru.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Our team consists of certified technicians who undergo continuous training on the latest VRV, VRF, ductable, and standard split systems.
            </p>
            <ul className="space-y-4 text-slate-800 font-medium">
              <li className="flex gap-2"><CheckCircle2 className="text-accent"/> Expert diagnostics and repairs</li>
              <li className="flex gap-2"><CheckCircle2 className="text-accent"/> Transparent pricing model</li>
              <li className="flex gap-2"><CheckCircle2 className="text-accent"/> Authorized sales of major brands</li>
            </ul>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/about-team.png"
              alt="AC HI-TECH technicians at work"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent flex items-end p-6">
              <p className="text-white font-bold text-lg">Bengaluru&apos;s Preferred HVAC Technicians — Since 2008</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
