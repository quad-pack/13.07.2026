"use client";
import { TrendingUp, Settings, ShoppingCart, Cpu, ClipboardCheck, UserCheck } from "lucide-react";
import Container from "../layout/Container";

const servicesDetails = [
  { 
    icon: TrendingUp, 
    name: "01. Corporate Market Access & B2B Growth", 
    points: [
      "Unlocking multi-year supply agreements with major pharmaceutical networks",
      "Direct commercial introductions to Tier-1 FMCG procurement teams",
      "Direct sales pipelines into large-scale state-backed dairy cooperatives"
    ] 
  },
  { 
    icon: Settings, 
    name: "02. Packaging Machinery Sourcing & Import", 
    points: [
      "Technical performance evaluation of international machinery vendors",
      "Sourcing imported and domestic machinery (new or refurbished configurations)",
      "End-to-end import pipeline management including logistics and compliance"
    ] 
  },
  { 
    icon: ShoppingCart, 
    name: "03. Raw Material & Chemical Trading", 
    points: [
      "Sourcing premium PVC films, PVDC coatings, and blister foils",
      "Procurement of technical resins and custom chemical formulations",
      "Supply chain auditing to minimize bottleneck risks and secure pricing"
    ] 
  },
  { 
    icon: Cpu, 
    name: "04. Cleanroom & GMP Production Advisory", 
    points: [
      "Audit-friendly plant layout setup and cleanroom compliance consulting",
      "Maximizing production line efficiency and reducing raw material scrap",
      "Implementation of standard validation and GMP-compliant testing cycles"
    ] 
  },
  { 
    icon: ClipboardCheck, 
    name: "05. Institutional & PSU Tender Management", 
    points: [
      "End-to-end bid preparation for government and PSU contracts",
      "Regulatory filing alignment and tender execution management",
      "Securing non-cyclical, high-volume public sector supply pipelines"
    ] 
  },
  { 
    icon: UserCheck, 
    name: "06. GMP Technical Workforce Sourcing", 
    points: [
      "Sourcing and screening qualified cleanroom operators and managers",
      "Placing technical staff trained in Good Manufacturing Practices (GMP)",
      "Provisioning specialized talent structures for food and pharma packaging lines"
    ] 
  }
];

export default function CoreServicesList() {
  return (
    <section className="bg-white py-24 border-b border-slate-100">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {servicesDetails.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.name} className="rounded-3xl border border-slate-200 p-8 hover:border-primary/50 hover:shadow-lg transition duration-300 bg-white">
                <div className="mb-6 inline-flex rounded-xl bg-primary/10 p-3 text-primary"><Icon size={24} /></div>
                <h3 className="text-lg font-bold text-slate-900 leading-tight">{s.name}</h3>
                <ul className="mt-4 space-y-3 text-xs text-slate-600">
                  {s.points.map((p) => <li key={p} className="leading-relaxed">• {p}</li>)}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
