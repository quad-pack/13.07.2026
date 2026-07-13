"use client";
import { motion } from "framer-motion";
import { BriefcaseBusiness, Users, Award, Building2 } from "lucide-react";
import Container from "../layout/Container";

const stats = [
  { icon: Award, number: "60+ Yrs", title: "Combined Expertise", description: "Leadership experience in flexible packaging physics, import frameworks, and raw material trading." },
  { icon: Users, number: "150+", title: "Tier-1 B2B Contacts", description: "Direct pathways to pharmaceutical formulation houses, corporate procurement, and large cooperatives." },
  { icon: Building2, number: "100%", title: "GMP Audit Compliance", description: "Cleanroom setups designed meticulously to clear strict pharmaceutical and food-grade inspections." },
  { icon: BriefcaseBusiness, number: "12+", title: "Substrates Handled", description: "Expertise in Alu Alu, PVC films, PVDC coatings, blister foils, cable wrap, and tagger foil lamination." },
];

export default function Stats() {
  return (
    <section className="bg-white py-20 border-b border-slate-100">
      <Container>
        <div className="mb-14 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-primary">Our Credentials</span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">Bridging Gaps with Combined Industry Experience</h2>
          <p className="mx-auto mt-4 max-w-3xl text-slate-600 leading-relaxed">
            We integrate commercial expansion with operational, technical, and supply chain solutions to dramatically reduce corporate risk and accelerate time-to-market.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-xl"
              >
                <div className="mb-5 inline-flex rounded-xl bg-primary/10 p-4 text-primary">
                  <Icon size={28} />
                </div>
                <h3 className="text-3xl font-bold text-slate-900">{item.number}</h3>
                <h4 className="mt-2 font-bold text-slate-800">{item.title}</h4>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
