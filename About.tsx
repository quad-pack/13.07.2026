"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Container from "../layout/Container";

const points = [
  "B2B Commercial Market Access & Marketing Support",
  "Turnkey Plant Setup, Layout Design & GMP Compliance",
  "Imported & Domestic Machinery Sourcing (New / Refurbished)",
  "Raw Material Trading, Resins, Foils & Chemical Sourcing",
];

export default function About() {
  return (
    <section className="bg-slate-50 py-24">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[500px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-lg"
          >
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('/images/home-about.jpg')` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-bold uppercase tracking-widest text-primary">About Our Enterprise</span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 lg:text-4xl leading-tight">Bridging Gaps Between Manufacturers & Customers</h2>
            <p className="mt-6 text-sm leading-relaxed text-slate-650">
              We are India's first organization that deals with complete 360-degree solutions for primary and secondary packaging material manufacturers. From turnkey plant setups, imported and domestic machinery selection, and chemical raw materials sourcing, to auditable compliance documentation, GMP certifications, workforce recruitment, and marketing growth support, we manage it all. Our core strength is deep professional networking across diverse industries and labels.
            </p>
            <div className="mt-8 space-y-4">
              {points.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={18} />
                  <span className="font-semibold text-slate-700 text-sm leading-tight">{point}</span>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Link href="/about" className="inline-flex rounded-lg bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary/90 shadow-md">
                Learn More About Us
              </Link>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
