"use client";
import { motion } from "framer-motion";
import { ShieldCheck, Award, Globe, Rocket } from "lucide-react";
import Container from "../layout/Container";

const features = [
  { title: "Quality & Compliance", description: "All turnkey plant layout recommendations and raw material sourcing protocols conform strictly to ISO, GMP, and food-safety standards.", icon: ShieldCheck },
  { title: "Flexible Packaging Insight", description: "Our leadership possesses deep technical competence in packaging physics, lamination layers (cable wrap, tagger foils), and chemical coatings.", icon: Award },
  { title: "Global Sourcing Network", description: "We bridge direct access to international machinery manufacturers, ensuring cost-efficient new or refurbished equipment acquisition.", icon: Globe },
  { title: "Commercial Scaling", description: "We act as your commercial arm, managing B2B marketing introduction cycles to Tier-1 buyers so your facility runs at maximum capacity.", icon: Rocket },
];

export default function TechFeatures() {
  return (
    <section className="bg-slate-50 py-24 border-b border-slate-100">
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="font-bold uppercase tracking-widest text-primary">Features</span>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 lg:text-4xl leading-tight">Why Partner With Us?</h2>
          <p className="mt-6 text-sm leading-relaxed text-slate-600">We integrate sales expansion, machinery imports, and regulatory compliance into a unified, risk-mitigated growth path for packaging companies.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .5, delay: index * .1 }} className="rounded-2xl bg-white p-8 shadow-sm border border-slate-150 transition hover:-translate-y-1 hover:shadow-md">
                <div className="mb-5 inline-flex rounded-xl bg-primary/10 p-4 text-primary"><Icon size={32} /></div>
                <h3 className="text-xl font-bold text-slate-900 leading-tight">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
