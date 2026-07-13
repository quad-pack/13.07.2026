"use client";
import { motion } from "framer-motion";
import { Award, Compass, HeartHandshake, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import Container from "../layout/Container";

const reasons = [
  { 
    title: "60+ Years Combined Expertise", 
    description: "Our leadership team brings over six decades of deep experience across flexible packaging physics, import logistics, and global sourcing networks.", 
    icon: Award 
  },
  { 
    title: "Direct Tier-1 Channels", 
    description: "We maintain direct linkages with top pharmaceutical formulation networks, FMCG procurement heads, and dairy cooperatives (such as KMF/Nandini).", 
    icon: Compass 
  },
  { 
    title: "Risk-Mitigated Ecosystem", 
    description: "We integrate commercial development with operational and technical support to eliminate fragmentation and accelerate time-to-market.", 
    icon: HeartHandshake 
  },
  { 
    title: "Turnkey Plant Sourcing", 
    description: "Guidance on imported and domestic machinery selection, cleanroom compliant engineering designs, and audit-ready documentation.", 
    icon: ShieldCheck 
  },
];

export default function WhyQuadpack() {
  return (
    <section className="bg-slate-900 py-24 text-white">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-bold uppercase tracking-widest text-secondary">Why Choose Quadpack Solutions</span>
            <h2 className="mt-4 text-3xl font-bold leading-tight lg:text-4xl">Your Strategic Sourcing & Advisory Partner</h2>
            <p className="mt-6 text-base leading-relaxed text-slate-300">
              We empower packaging manufacturers to scale volumes and protect operational margins. By combining direct corporate buyer channels with regulatory compliance and turnkey plant setup expertise, we ensure your facility operates with absolute efficiency.
            </p>
            <Link href="/contact" className="mt-10 inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-4 font-semibold text-white transition duration-200 hover:bg-primary/90 shadow-lg">
              Contact Our Team <ArrowRight size={18} />
            </Link>
          </motion.div>
          
          <div className="grid gap-6 sm:grid-cols-2">
            {reasons.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="rounded-2xl bg-white/5 p-6 border border-white/5 hover:border-primary/30 transition duration-300"
                >
                  <div className="mb-4 text-secondary">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-white leading-tight">{item.title}</h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
