"use client";
import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";
import Container from "../layout/Container";

export default function MissionVision() {
  return (
    <section className="bg-slate-50 py-24 border-b border-slate-100">
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="font-bold uppercase tracking-widest text-primary">Our Purpose</span>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 lg:text-4xl leading-tight">Vision & Mission</h2>
          <p className="mt-6 text-sm leading-relaxed text-slate-600">Our core commitment centers on bridging the gap between premium packaging manufacturers and corporate buyers through integrated advisory, global sourcing, and institutional market access.</p>
        </div>
        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-3xl bg-white p-8 shadow-sm border border-slate-150">
            <div className="mb-6 inline-flex rounded-2xl bg-primary/10 p-4 text-primary"><Target size={32} /></div>
            <h3 className="text-2xl font-bold text-slate-900">Our Mission</h3>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">To empower packaging manufacturers with comprehensive commercial, sourcing, and technical advisory services that dramatically improve production efficiency, facilitate global technology adoption, and cultivate long-term corporate brand partnerships.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="rounded-3xl bg-white p-8 shadow-sm border border-slate-150">
            <div className="mb-6 inline-flex rounded-2xl bg-secondary/10 p-4 text-secondary"><Eye size={32} /></div>
            <h3 className="text-2xl font-bold text-slate-900">Our Vision</h3>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">To become India's most trusted strategic partner for the packaging industry by transforming manufacturing capabilities into sustainable institutional business opportunities through continuous innovation, technical excellence, and global sourcing expertise.</p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
