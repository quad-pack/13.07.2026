"use client";
import { motion } from "framer-motion";
import Container from "../layout/Container";

export default function ServicesHero() {
  return (
    <section className="bg-slate-950 pt-40 pb-24 text-white text-center">
      <Container>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold lg:text-5xl">Our Sourcing & Advisory Services</h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400 text-sm">We provide end-to-end B2B commercial access, plant layout planning, machinery import consultancy, and GMP compliance support for flexible packaging material manufacturers.</p>
        </motion.div>
      </Container>
    </section>
  );
}
