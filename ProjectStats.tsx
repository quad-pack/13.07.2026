"use client";
import { motion } from "framer-motion";
import { BriefcaseBusiness, Building2, Users, Award } from "lucide-react";
import Container from "../layout/Container";

const stats = [
  { value: "150+", label: "Partnerships Sourced", icon: BriefcaseBusiness },
  { value: "60+ Yrs", label: "Combined Experience", icon: Users },
  { value: "100%", label: "GMP Audit Readiness", icon: Building2 },
  { value: "12+", label: "Core Substrates", icon: Award },
];

export default function ProjectStats() {
  return (
    <section className="bg-primary py-24 text-white">
      <Container>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div key={item.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.15 }} className="text-center">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white/10 border border-white/15 text-secondary shadow-lg"><Icon size={34} /></div>
                <h3 className="text-4xl font-bold">{item.value}</h3>
                <p className="mt-4 text-slate-200 text-sm font-semibold uppercase tracking-wider">{item.label}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
