"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "../layout/Container";

export default function ServicesCTA() {
  return (
    <section className="bg-primary py-24 text-white">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl leading-tight">Ready To Scale Your Packaging Plant?</h2>
          <p className="mt-6 text-sm text-slate-200">Let our sourcing and compliance experts help you select machinery, secure premium raw materials, or expand your B2B sales pipelines.</p>
          <div className="mt-10">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-primary hover:bg-slate-100 transition shadow-md">
              Contact Our Team <ArrowRight size={18} className="text-secondary" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
