"use client";
import { motion } from "framer-motion";
import { ShieldCheck, Cpu, HeartHandshake, Zap } from "lucide-react";
import Container from "../layout/Container";

const values = [
  { icon: ShieldCheck, title: "Strict Compliance", description: "Rigorous alignment with GMP, ISO standards, cleanroom rules, and FDA/food-grade packaging audits." },
  { icon: Cpu, title: "Sourcing Excellence", description: "Bridging access to domestic and imported machinery (new/refurbished), raw material resins, and chemical inputs." },
  { icon: HeartHandshake, title: "Long-term Partnerships", description: "Cultivating direct, high-value commercial relationships between packaging manufacturers and Tier-1 corporate buyers." },
  { icon: Zap, title: "Operational Efficiency", description: "Eliminating fragmented agent layers to lower corporate risk profiles, optimize margins, and accelerate time-to-market." }
];

export default function CoreValues() {
  return (
    <section className="bg-white py-24 border-b border-slate-100">
      <Container>
        <div className="mb-16 text-center">
          <span className="font-bold uppercase tracking-widest text-primary">Principles</span>
          <h2 className="text-3xl font-bold text-slate-900 leading-tight">Our Core Values</h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, idx) => {
            const Icon = v.icon;
            return (
              <motion.div key={v.title} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="text-center p-6 rounded-2xl border border-slate-100 hover:shadow-lg transition">
                <div className="mx-auto mb-4 inline-flex rounded-full bg-primary/5 p-4 text-primary"><Icon size={28} /></div>
                <h3 className="text-lg font-bold text-slate-900 leading-tight">{v.title}</h3>
                <p className="mt-3 text-xs text-slate-500 leading-relaxed">{v.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
