import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <section className="bg-slate-900 pt-32 pb-20 text-center border-b-[6px] border-accent">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Us</h1>
        <p className="text-slate-400 max-w-xl mx-auto">Get in touch for immediate HVAC repairs, inquiries, or customized commercial quotations.</p>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-inner grid lg:grid-cols-2 gap-12">
          
          {/* Contact Details */}
          <div className="space-y-8">
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Reach Out Directly</h2>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                     <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                       <Phone className="text-primary" />
                     </div>
                     <div>
                       <h4 className="font-bold text-slate-900 mb-1">Call Us</h4>
                       <a href="tel:+919876543210" className="text-slate-600 hover:text-primary transition-colors text-lg">+91 98765 43210</a>
                     </div>
                  </div>
                  
                  <div className="flex gap-4">
                     <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                       <Mail className="text-primary" />
                     </div>
                     <div>
                       <h4 className="font-bold text-slate-900 mb-1">Email Us</h4>
                       <a href="mailto:info@achitecg.com" className="text-slate-600 hover:text-primary transition-colors">info@achitecg.com</a>
                     </div>
                  </div>

                  <div className="flex gap-4">
                     <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                       <MapPin className="text-primary" />
                     </div>
                     <div>
                       <h4 className="font-bold text-slate-900 mb-1">Office Address</h4>
                       <p className="text-slate-600 leading-relaxed">
                         Shop No: 2, GR Home's, 207, 4th Cross Rd,<br/>
                         KSRP Quarters, Opp Rayasandra,<br/>
                         Bengaluru, Karnataka 560100
                       </p>
                     </div>
                  </div>
                  
                  <div className="flex gap-4">
                     <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                       <Clock className="text-primary" />
                     </div>
                     <div>
                       <h4 className="font-bold text-slate-900 mb-1">Business Hours</h4>
                       <p className="text-slate-600">Monday - Saturday: 9:00 AM - 8:00 PM</p>
                       <p className="text-slate-600">Sunday: Emergency Services Only</p>
                     </div>
                  </div>
                </div>
             </div>
             
             {/* Maps */}
             <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-100 h-80 overflow-hidden relative">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.336423015569!2d77.65345941094038!3d12.86675271670984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae13531ba6e1b7%3A0xe5a3637feeb1b00e!2sRayasandra%2C%20Bengaluru%2C%20Karnataka%20560099!5e0!3m2!1sen!2sin!4v1712644265431!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{border: 0}} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-xl filter grayscale hover:grayscale-0 transition-all duration-500 absolute inset-0"
                ></iframe>
             </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-slate-100 flex flex-col justify-center">
             <h2 className="text-3xl font-bold text-slate-900 mb-2">Send a Message</h2>
             <p className="text-slate-500 mb-8">Fill out the form below and our team will get back to you within 2 hours.</p>
             
             <form className="space-y-6">
                <div>
                   <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                   <input type="text" placeholder="Your Name" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" required />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                   <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                      <input type="tel" placeholder="+91..." className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" required />
                   </div>
                   <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Service</label>
                      <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all cursor-pointer" required>
                         <option value="" disabled selected>Select Service</option>
                         <option value="installation">Installation</option>
                         <option value="repair">Repair</option>
                         <option value="amc">AMC</option>
                         <option value="commercial">Commercial/VRV</option>
                      </select>
                   </div>
                </div>
                <div>
                   <label className="block text-sm font-bold text-slate-700 mb-2">Additional Message</label>
                   <textarea rows={4} placeholder="How can we assist you?" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"></textarea>
                </div>
                
                <button type="button" className="w-full bg-primary hover:bg-primary-light text-white font-bold py-4 rounded-xl transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/30 mt-4 text-lg">
                   Submit Request
                </button>
             </form>
          </div>

        </div>
      </section>
    </>
  );
}
