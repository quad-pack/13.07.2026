"use client";
import { Search, Compass, ShieldAlert, Rocket } from "lucide-react";
import Container from "../layout/Container";

const processSteps = [
  { title: "01. Facility Audit", icon: Search, description: "Analyzing current plant capacity, compliance status, and market expansion targets." },
  { title: "02. Strategy & Sourcing", icon: Compass, description: "Recommending new/refurbished machinery, raw material routes, and cleanroom setups." },
  { title: "03. Compliance Setup", icon: ShieldAlert, description: "Preparing regulatory documentation, ISO cleanroom structures, and quality audits." },
  { title: "04. Buyer Integration", icon: Rocket, description: "Launching direct commercial lines to Tier-1 buyers and PSU tender networks." },
];

export default function ServicesProcess() {
  return (
    <section className="bg-white py-24 border-b border-slate-100">
      <Container>
        <div className="text-center mb-16">
          <span className="font-bold uppercase tracking-widest text-primary">Our Strategy</span>
          <h2 className="text-3xl font-bold text-slate-900 leading-tight">Operational Advisory Steps</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="p-6 bg-slate-50 rounded-2xl relative border border-slate-150 shadow-sm">
                <div className="mb-4 text-primary"><Icon size={28} /></div>
                <h3 className="text-base font-bold text-slate-900 leading-tight">{p.title}</h3>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed">{p.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
