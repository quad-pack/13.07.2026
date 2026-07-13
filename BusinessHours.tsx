"use client";
import { CalendarDays, Clock3 } from "lucide-react";
import Container from "../layout/Container";

const hours = [
  { day: "Monday - Friday", time: "9:00 AM - 6:00 PM" },
  { day: "Saturday", time: "9:00 AM - 1:00 PM" },
  { day: "Sunday", time: "Closed" }
];

export default function BusinessHours() {
  return (
    <section className="bg-slate-50 py-24 border-b border-slate-100">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <span className="font-bold uppercase tracking-widest text-primary">Office Hours</span>
            <h2 className="mt-4 text-3xl font-bold leading-tight">Business Hours</h2>
          </div>
          <div className="overflow-hidden rounded-3xl bg-white shadow-sm border border-slate-200">
            {hours.map((item) => (
              <div key={item.day} className="flex items-center justify-between border-b border-slate-150 p-6 last:border-none hover:bg-slate-50/50 transition">
                <div className="flex items-center gap-4">
                  <CalendarDays className="text-primary" />
                  <span className="font-semibold text-sm text-slate-800">{item.day}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock3 className="text-secondary" />
                  <span className="text-sm text-slate-600 font-medium">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
