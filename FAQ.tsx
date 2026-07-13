"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Container from "../layout/Container";

const faqs = [
  { 
    question: "What types of packaging substrates do you handle?", 
    answer: "We specialize in primary and secondary packaging materials. This includes PVC films, PVDC coatings, blister foils, Alu Alu cold-form structures, lamination films, cable wraps, and tagger foils." 
  },
  { 
    question: "How do you assist existing plants with sales and marketing?", 
    answer: "If you have a running manufacturing facility but lack sales channels, we act as your B2B commercial partner. We leverage our direct connections with top pharmaceutical formulation networks, global FMCG brands, and dairy cooperatives (like KMF/Nandini) to secure high-volume supply agreements." 
  },
  { 
    question: "What is included in your turnkey plant setup advisory?", 
    answer: "We guide you through the entire lifecycle: machine selection (imported/domestic, new/refurbished), chemical/raw material sourcing, audit-friendly plant layout designs, cleanroom compliance configuration, and preparation of documentation to clear pharmaceutical-grade audits." 
  },
];

export default function FAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="bg-slate-50 py-24 border-b border-slate-100">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="mb-14 text-center">
            <span className="font-bold uppercase tracking-widest text-primary">FAQ</span>
            <h2 className="mt-4 text-3xl font-bold leading-tight">Frequently Asked Questions</h2>
          </div>
          {faqs.map((faq, index) => (
            <div key={faq.question} className="mb-5 overflow-hidden rounded-xl bg-white shadow-sm border border-slate-150">
              <button onClick={() => setActive(active === index ? null : index)} className="flex w-full items-center justify-between p-6 text-left hover:bg-slate-50/50">
                <span className="font-semibold text-slate-800 text-sm leading-tight">{faq.question}</span>
                <ChevronDown className={`transition-transform duration-250 flex-shrink-0 text-slate-500 ${active === index ? "rotate-180" : ""}`} />
              </button>
              {active === index && (
                <div className="border-t px-6 pb-6 pt-4 text-xs text-slate-600 leading-relaxed">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
