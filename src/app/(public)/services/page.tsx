import Image from "next/image";
import { Wrench, Settings, Snowflake, ShieldCheck } from "lucide-react";

export default function ServicesPage() {
  const services = [
    { title: "AC Installation", desc: "Professional installation for split, window, and advanced cassette units ensuring optimal cooling and zero leaks.", icon: Settings },
    { title: "AC Repair & Servicing", desc: "Comprehensive fault diagnosis, gas charging, filter cleaning, and PCB repairs.", icon: Wrench },
    { title: "VRF / VRV Systems", desc: "Commercial-grade variable refrigerant flow systems for large office spaces and entire buildings.", icon: Snowflake },
    { title: "Annual Maintenance Contracts (AMC)", desc: "Priority service, free periodic checkups, and discounted parts for uninterrupted operations all year.", icon: ShieldCheck },
  ];

  return (
    <>
      <section className="relative pt-32 pb-20 text-center border-b-[6px] border-primary-light overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/services-hero.png"
            alt="AC HI-TECH service technician"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-slate-900/75" />
        </div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-slate-300 max-w-xl mx-auto">Comprehensive HVAC services tailored for residential and commercial demands.</p>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-inner grid lg:grid-cols-2 gap-8">
          {services.map((s, i) => (
             <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow flex gap-6">
                <div className="shrink-0 w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center">
                  <s.icon size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{s.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-lg">{s.desc}</p>
                </div>
             </div>
          ))}
        </div>
      </section>
    </>
  );
}
