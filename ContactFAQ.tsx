"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Container from "../layout/Container";

const faqs = [
  { 
    question: "How quickly do you respond to inquiries?", 
    answer: "Our strategic growth team reviews and replies to all sourcing, turnkey plant setup, and B2B sales inquiries within 24–48 business hours." 
  },
  { 
    question: "Can we schedule a physical plant site consultation?", 
    answer: "Yes. Please use the contact form above to outline your manufacturing site coordinates, current equipment, and target substrates, and our advisory team will coordinate a meeting." 
  }
];

export default function ContactFAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="bg-white py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-slate-900 leading-tight">Inquiry FAQs</h2>
          </div>
          {faqs.map((faq, index) => (
            <div key={faq.question} className="mb-4 rounded-xl border bg-white shadow-sm hover:border-primary/20 transition">
              <button onClick={() => setActive(active === index ? null : index)} className="flex w-full items-center justify-between p-5 text-left font-semibold text-slate-800 text-sm">
                <span>{faq.question}</span>
                <ChevronDown className={`transition-transform duration-200 text-slate-500 ${active === index ? "rotate-180" : ""}`} />
              </button>
              {active === index && <div className="border-t p-5 text-xs text-slate-600 leading-relaxed">{faq.answer}</div>}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
