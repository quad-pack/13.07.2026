"use client";
import { motion } from "framer-motion";
import { BadgeCheck, ShieldCheck, Award, ClipboardCheck, FileCheck, Star } from "lucide-react";
import Container from "../layout/Container";

const certifications = [
  { title: "ISO 9001", subtitle: "Quality Management", description: "Enforcing quality standards in raw chemical, resin, and film sourcing procedures.", icon: BadgeCheck },
  { title: "GMP Compliance", subtitle: "Good Manufacturing Practices", description: "Strict cleanroom standards for primary pharmaceutical and food packaging materials.", icon: ShieldCheck },
  { title: "FDA Audit Readiness", subtitle: "Regulatory Standards", description: "Advisory setups designed to pass standard FDA, BRC, and ISO cleanroom packaging audits.", icon: ClipboardCheck },
  { title: "Startup India Recognition", subtitle: "DPIIT, Govt. of India", description: "Recognized as an official startup by the Department for Promotion of Industry and Internal Trade under Certificate No. DIPP266237.", icon: FileCheck },
  { title: "MSME Registered", subtitle: "Ministry of Micro, Small & Medium Enterprises", description: "Registered micro enterprise under Udyam Number UDYAM-KR-03-0717326, providing certified services.", icon: Star },
  { title: "Technical Expertise", subtitle: "Combined Competency", description: "Backed by leaders with over 60 years of combined flexible packaging domain experience.", icon: Award },
];

export default function Certifications() {
  return (
    <section className="bg-white py-24 border-b border-slate-100">
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="font-bold uppercase tracking-widest text-primary">Standards & Verification</span>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 lg:text-4xl">Quality & Compliance Advisory</h2>
          <p className="mt-6 text-sm leading-relaxed text-slate-600">Our advisory services help packaging manufacturers achieve international compliance standards and pass critical institutional audits.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1, duration: 0.5 }} className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 shadow-sm hover:shadow-md transition duration-300">
                <div className="mb-4 text-primary"><Icon size={32} /></div>
                <h3 className="text-lg font-bold text-slate-900 leading-tight">{item.title}</h3>
                <span className="text-xs font-semibold text-secondary block mt-1">{item.subtitle}</span>
                <p className="mt-4 text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
