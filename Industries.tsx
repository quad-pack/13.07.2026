"use client";
import { motion } from "framer-motion";
import { Pill, ShieldCheck, Layers, ShoppingBag } from "lucide-react";
import Container from "../layout/Container";

const industries = [
  { 
    icon: Pill, 
    title: "Pharmaceutical Packaging", 
    description: "High-compliance primary packaging substrates including PVC films, PVDC coatings, blister foils, and Alu Alu cold-form structures requiring zero-defect quality." 
  },
  { 
    icon: ShieldCheck, 
    title: "Food Packaging Material", 
    description: "Highly clean, barrier-coated substrates and films engineered for strict hygiene, freshness preservation, and compliance with institutional food safety standards." 
  },
  { 
    icon: Layers, 
    title: "Special Lamination & Coating", 
    description: "Custom multi-layered laminates and specialized coating services for technical industrial applications such as cable wraps and tagger foils." 
  },
  { 
    icon: ShoppingBag, 
    title: "FMCG Supply Chains", 
    description: "Flexible barrier films and secondary packaging solutions integrated directly into global fast-moving consumer goods and dairy cooperative distribution paths." 
  }
];

export default function Industries() {
  return (
    <section className="bg-slate-50 py-24 border-b border-slate-100">
      <Container>
        <div className="mb-16 text-center">
          <span className="font-bold uppercase tracking-widest text-primary">Sectors Served</span>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 lg:text-4xl">Focused Packaging Ecosystems</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-500 text-sm">
            We provide specialized marketing, raw materials sourcing, and compliance-driven plant setup support across high-compliance markets.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 justify-center">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="rounded-2xl bg-white p-8 shadow-sm border border-slate-100 transition duration-300 hover:-translate-y-2 hover:shadow-md hover:border-primary/20"
              >
                <div className="mb-5 inline-flex rounded-full bg-secondary/15 p-4 text-secondary">
                  <Icon size={26} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 leading-tight">{ind.title}</h3>
                <p className="mt-3 text-xs text-slate-500 leading-relaxed">{ind.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
