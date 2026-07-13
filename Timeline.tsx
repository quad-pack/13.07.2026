"use client";
import { motion } from "framer-motion";
import { Building2, BriefcaseBusiness, Cpu, Award, Rocket } from "lucide-react";
import Container from "../layout/Container";

const timeline = [
  { year: "March 2026", title: "LLP Incorporation", description: "Quadpack Solutions LLP is officially incorporated on 13-03-2026, establishing our strategic advisory base in Bengaluru.", icon: Building2 },
  { year: "June 2026", title: "DPIIT Startup India Recognition", description: "Recognized as a startup by the Department for Promotion of Industry and Internal Trade under Certificate No. DIPP266237.", icon: BriefcaseBusiness },
  { year: "June 2026", title: "Udyam MSME Registered", description: "Formally registered under MSME Udyam Number UDYAM-KR-03-0717326 to support structured government-linked B2B partnerships.", icon: Cpu },
  { year: "Active 2026", title: "360° Sourcing & Setup Operations", description: "Managing imported and domestic machinery sourcing, cleanroom compliance audits, and raw chemical material supply chains.", icon: Award },
  { year: "Future", title: "Ecosystem Expansion", description: "Expanding into sustainable flexible packaging lamination layers (cable wrap, tagger foils) and automated cleanroom setups globally.", icon: Rocket },
];

export default function Timeline() {
  return (
    <section className="bg-slate-900 py-24 text-white">
      <Container>
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <span className="font-bold uppercase tracking-widest text-secondary">Our Journey</span>
          <h2 className="mt-4 text-3xl font-bold lg:text-4xl">Our Timeline</h2>
          <p className="mt-6 text-base leading-relaxed text-slate-300">Every milestone reflects our commitment to bridging gaps, facilitating technology import, and supporting packaging manufacturers' growth.</p>
        </div>
        <div className="relative">
          <div className="absolute left-8 top-0 h-full w-1 bg-primary lg:left-1/2 lg:-translate-x-1/2" />
          <div className="space-y-16">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              const isEven = index % 2 === 0;
              return (
                <motion.div key={item.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .5, delay: index * .15 }} className={`relative flex flex-col lg:flex-row ${isEven ? 'lg:flex-row-reverse' : ''} gap-8 lg:gap-0`}>
                  <div className="absolute left-8 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-primary lg:left-1/2">
                    <div className="h-2 w-2 rounded-full bg-white" />
                  </div>
                  <div className="w-full pl-16 lg:w-1/2 lg:px-12">
                    <div className="rounded-2xl bg-white/5 p-6 border border-white/5">
                      <span className="text-xl font-bold text-secondary">{item.year}</span>
                      <div className="mt-3 flex items-center gap-3">
                        <Icon size={20} className="text-slate-400" />
                        <h3 className="text-lg font-bold leading-tight">{item.title}</h3>
                      </div>
                      <p className="mt-3 text-xs text-slate-300 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                  <div className="hidden lg:block lg:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
