import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import Container from "./Container";
import { navigation } from "./Navigation";

const services = [
  "Corporate Market Access",
  "Machinery Sourcing & Import",
  "Raw Material & Chemical Sourcing",
  "Technical Advisory for GMP Lines",
  "Institutional Tender Management",
  "GMP-Compliant Workforce Sourcing"
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-primary/20">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Context */}
          <div>
            <div className="mb-6 flex items-center">
              <div className="relative bg-white rounded-lg px-3 py-1.5 shadow-md">
                <Image 
                  src="/images/logo.png" 
                  alt="Quadpack Solutions LLP Logo" 
                  width={180} 
                  height={55} 
                  className="h-9 w-auto object-contain"
                />
              </div>
            </div>
            <p className="leading-6 text-slate-400 text-xs">
              Bengaluru-based marketing, sourcing, and technical advisory enterprise. We are India's first organization to offer complete 360-degree solutions to primary and secondary packaging material manufacturers.
            </p>
            <div className="mt-6 flex flex-col gap-1.5 text-[10px] text-slate-500 font-medium">
              <p>LLPIN: ACW-2590</p>
              <p>GSTN: 29AABFQ4458M1ZO</p>
              <p className="text-secondary border-t border-slate-900 pt-1.5">DIPP Startup India Certificate: DIPP266237</p>
              <p className="text-secondary">Udyam Registration: UDYAM-KR-03-0717326</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-6 text-base font-semibold text-white border-b border-primary/25 pb-2">Quick Links</h4>
            <ul className="space-y-4 text-xs">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="flex items-center gap-2 transition hover:text-secondary">
                    <ArrowRight size={14} className="text-secondary" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services Links */}
          <div>
            <h4 className="mb-6 text-base font-semibold text-white border-b border-primary/25 pb-2">Services</h4>
            <ul className="space-y-4 text-xs">
              {services.map((service) => (
                <li key={service} className="flex items-center gap-2">
                  <ArrowRight size={14} className="text-secondary" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="mb-6 text-base font-semibold text-white border-b border-primary/25 pb-2">Contact Us</h4>
            <div className="space-y-5 text-xs">
              <div className="flex gap-3">
                <MapPin className="mt-1 text-secondary flex-shrink-0" size={16} />
                <p className="leading-5">
                  No 33, 1st Main Road, Gramadhana, HMT Layout, R T Nagar, Bangalore - 560032, Karnataka, India
                </p>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-1 text-secondary flex-shrink-0" size={16} />
                <div className="flex flex-col gap-2">
                  <div>
                    <a href="tel:+919016188028" className="hover:text-white font-semibold">+91 90161 88028</a>
                    <p className="text-[10px] text-slate-500 font-medium">Ananda M. (Director)</p>
                  </div>
                  <div>
                    <a href="tel:+919586338661" className="hover:text-white font-semibold">+91 95863 38661</a>
                    <p className="text-[10px] text-slate-500 font-medium">Anjan M. (Strategic Advisory)</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="mt-1 text-secondary flex-shrink-0" size={16} />
                <a href="mailto:quadpacksolutions@gmail.com" className="hover:text-white break-all">
                  quadpacksolutions@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-900 py-6 text-center text-[10px] text-slate-500">
          © {new Date().getFullYear()} Quadpack Solutions LLP. All Rights Reserved.
        </div>
      </Container>
    </footer>
  );
}
