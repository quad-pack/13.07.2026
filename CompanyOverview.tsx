"use client";
import { motion } from "framer-motion";
import Container from "../layout/Container";

export default function CompanyOverview() {
  return (
    <section className="bg-white py-24 border-b border-slate-100">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="font-bold uppercase tracking-widest text-primary">Overview</span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 leading-tight">Bridging Manufacturer & Customer</h2>
            <p className="mt-6 text-sm text-slate-600 leading-relaxed">
              Quadpack Solutions LLP is India's first organization that deals with complete 360-degree solutions to primary and secondary packaging material manufacturers. We provide holistic support covering plant setup, imported and domestic new or refurbished machinery sourcing, raw material chemical sourcing, certification support, auditable cleanroom configurations (in terms of both physical layouts and compliance documentation), production guidance, GMP-compliant human resource sourcing, and commercial marketing/sales introductions. Our base is built on deep-rooted networking across diverse industrial labels.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-3xl border border-primary/20 bg-slate-50 p-8 flex flex-col justify-center shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 leading-tight">Our Strategic Approach</h3>
            <p className="mt-4 text-xs text-slate-600 leading-relaxed">By uniting global sourcing expertise, end-to-end technical insights, and established corporate access, we empower manufacturers to transform baseline production capabilities into highly sustainable, institutional-grade business opportunities.</p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
