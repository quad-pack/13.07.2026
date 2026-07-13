"use client";
import { useState, FormEvent } from "react";
import { MapPin, Phone, Mail, Award, FileText } from "lucide-react";
import Container from "../layout/Container";

export default function ContactInfoAndForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-white py-24 border-b border-slate-100">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Details Column */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 leading-tight">Get in Touch Directly</h2>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              We look forward to partnering with your packaging manufacturing business to streamline operations, facilitate imported machinery selection, or expand B2B sales connections.
            </p>
            <div className="mt-8 space-y-6 text-sm">
              <div className="flex gap-4">
                <MapPin className="text-primary flex-shrink-0" size={20} />
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900">Registered Office</span>
                  <p className="text-slate-600 leading-relaxed mt-1">
                    No 33, 1st Main Road, Gramadhana, HMT Layout, R T Nagar, Bangalore - 560032, Karnataka, India
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <Phone className="text-primary flex-shrink-0" size={20} />
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900">Phone Directory</span>
                  <div className="grid gap-3 sm:grid-cols-2 mt-1">
                    <div>
                      <a href="tel:+919016188028" className="font-semibold text-slate-800 hover:text-primary">+91 90161 88028</a>
                      <p className="text-xs text-slate-500 font-medium">Ananda Mukhopadhyay (Director)</p>
                    </div>
                    <div>
                      <a href="tel:+919586338661" className="font-semibold text-slate-800 hover:text-primary">+91 95863 38661</a>
                      <p className="text-xs text-slate-500 font-medium">Anjan Mitra (Strategic Advisory)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="text-primary flex-shrink-0" size={20} />
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900">Email Inquiry</span>
                  <a href="mailto:quadpacksolutions@gmail.com" className="text-slate-600 hover:text-primary mt-1 font-semibold">
                    quadpacksolutions@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4 border-t border-slate-100 pt-6">
                <FileText className="text-secondary flex-shrink-0" size={20} />
                <div className="flex flex-col text-xs text-slate-500">
                  <p>LLPIN: ACW-2590</p>
                  <p className="mt-1">GSTN: 29AABFQ4458M1ZO</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Send an Inquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" required className="w-full rounded-lg border bg-white p-4 text-xs shadow-inner" placeholder="Your Full Name" />
              <input type="email" required className="w-full rounded-lg border bg-white p-4 text-xs shadow-inner" placeholder="Email Address" />
              <textarea required rows={4} className="w-full rounded-lg border bg-white p-4 text-xs shadow-inner" placeholder="Tell us about your factory setups or sourcing needs..." />
              <button type="submit" className="w-full rounded-xl bg-primary py-4 font-semibold text-white hover:bg-primary/95 transition-all shadow-md">Send Message</button>
              {submitted && <p className="text-xs font-semibold text-green-600 mt-2">Thank you! Your message has been submitted successfully. Our partners will get back to you within 24 hours.</p>}
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
