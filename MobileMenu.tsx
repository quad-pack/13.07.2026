"use client";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { navigation } from "./Navigation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          {/* Drawer */}
          <motion.aside
            className="fixed right-0 top-0 z-50 h-full w-80 max-w-[85%] bg-white shadow-2xl lg:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between border-b p-6">
              <div className="relative bg-slate-50 rounded-lg p-1.5 border border-slate-100">
                <Image 
                  src="/images/logo.png" 
                  alt="Quadpack Solutions Logo" 
                  width={150} 
                  height={45} 
                  className="h-8 w-auto object-contain"
                />
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-2 hover:bg-slate-100 text-slate-500"
                aria-label="Close Menu"
              >
                <X size={24} />
              </button>
            </div>
            <nav className="flex flex-col p-6">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="rounded-md px-4 py-3 text-base font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="border-t p-6">
              <Link
                href="/contact"
                onClick={onClose}
                className="block rounded-lg bg-primary px-5 py-3 text-center font-semibold text-white transition hover:bg-primary/95 shadow-md"
              >
                Get a Quote
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
