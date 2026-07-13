"use client";
import { motion } from "framer-motion";
import { TrendingUp, Settings, ShoppingCart, Cpu, ClipboardCheck, UserCheck } from "lucide-react";
import Container from "../layout/Container";

const services = [
  { 
    icon: TrendingUp, 
    title: "01. Commercial Business Development", 
    description: "Leveraging established corporate relationships with top pharmaceutical networks, FMCG brands, and dairy cooperatives to secure multi-year supply contracts." 
  },
  { 
    icon: Settings, 
    title: "02. Packaging Machinery Sourcing & Import", 
    description: "Managing technical evaluation, import compliance, and logistics for advanced global packaging machinery (new, refurbished, domestic, and imported)." 
  },
  { 
    icon: ShoppingCart, 
    title: "03. Raw Material & Chemical Trading", 
    description: "Sourcing premium substrates like PVC films, PVDC coatings, specialized resins, aluminum foils, and custom chemical formulations securely." 
  },
  { 
    icon: Cpu, 
    title: "04. Cleanroom & GMP Line Advisory", 
    description: "Providing production-floor advisory to maximize efficiency, minimize scrap, layout design matching, and implement strict GMP cleanroom protocols." 
  },
  { 
    icon: ClipboardCheck, 
    title: "05. Institutional Tender Management", 
    description: "Managing bid preparation, regulatory filings, and execution steps to secure profitable non-cyclical public sector and PSU contracts." 
  },
  { 
    icon: UserCheck, 
    title: "06. GMP Technical Workforce Sourcing", 
    description: "Sourcing and vetting highly skilled technical and operational personnel trained specifically for cleanroom-compliant packaging lines." 
  },
];

export default function Services() {
  return (
    <section className="bg-white py-24 border-b border-slate-100">
      <Container>
        <div className="mb-16 text-center">
          <span className="font-bold uppercase tracking-widest text-primary">Comprehensive Service Suite</span>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 lg:text-4xl">Our Advisory & Sourcing Capabilities</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-500 text-sm">
            We act as your single strategic partner, streamlining every dimension of the value chain so your leadership can focus on manufacturing precision and plant optimization.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <motion.div
                key={srv.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex rounded-xl bg-primary/10 p-4 text-primary">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 leading-tight">{srv.title}</h3>
                <p className="mt-3 text-sm text-slate-500 leading-relaxed">{srv.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
