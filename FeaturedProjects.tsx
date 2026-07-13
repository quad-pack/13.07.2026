"use client";
import { motion } from "framer-motion";
import Container from "../layout/Container";

const projects = [
  { 
    title: "Primary Blister Foil Line Setup", 
    category: "Turnkey Plant Setup", 
    image: "/images/projects/project-1.jpg", 
    description: "Guided the complete layout design, cleanroom compliance auditing, machinery selection, and GMP documentation to pass pharmaceutical-grade inspections." 
  },
  { 
    title: "High-Speed Industrial Laminator", 
    category: "Machinery Sourcing", 
    image: "/images/projects/project-2.jpg", 
    description: "Sourced, imported, and managed custom logistics for a refurbished German multi-layer laminating and coating machine for cable wrap and tagger foil production." 
  },
  { 
    title: "Tier-1 B2B Market Access", 
    category: "Commercial Growth", 
    image: "/images/projects/project-3.jpg", 
    description: "Partnered with a food-grade film manufacturer to secure direct supply contracts with leading pharmaceutical brands and large dairy cooperatives." 
  },
];

export default function FeaturedProjects() {
  return (
    <section className="bg-white py-24 border-b border-slate-100">
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="font-bold uppercase tracking-widest text-primary">Featured Case Studies</span>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl leading-tight">Delivering Operational & Commercial Results</h2>
          <p className="mt-6 text-sm leading-relaxed text-slate-600">A selection of advisory, sourcing, and commercial business development projects completed for flexible packaging producers.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .5, delay: index * .15 }} className="overflow-hidden rounded-3xl bg-white shadow-sm border border-slate-200 transition hover:-translate-y-2 hover:shadow-xl hover:border-primary/20">
              <div className="relative h-72 bg-slate-200">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${project.image}')` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white shadow-md">{project.category}</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-900 leading-tight">{project.title}</h3>
                <p className="mt-3 text-xs text-slate-500 leading-relaxed">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
