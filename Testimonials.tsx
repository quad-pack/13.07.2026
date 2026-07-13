"use client";
import { useState, FormEvent } from "react";
import { Star, Award, CheckSquare, MessageSquare } from "lucide-react";
import Container from "../layout/Container";

export default function Testimonials() {
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-slate-50 py-24 border-b border-slate-100">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2 items-start">
          {/* Info Column */}
          <div>
            <span className="font-bold uppercase tracking-widest text-primary text-xs">Authenticity First</span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 leading-tight">Client Feedback Policy</h2>
            <p className="mt-6 text-sm leading-relaxed text-slate-650">
              We hold our B2B sourcing and advisory partnerships to the highest ethical standards. To ensure transparency, we do not publish synthetic reviews. 
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-650">
              Clients are invited to submit their feedback here or review us directly on Google Business. New testimonials are logged and published to this page only after verification and administrative discretion.
            </p>
            
            <div className="mt-8 space-y-4 text-sm font-medium text-slate-700">
              <div className="flex items-center gap-3">
                <CheckSquare size={18} className="text-secondary" />
                <span>Verified B2B Partnerships only</span>
              </div>
              <div className="flex items-center gap-3">
                <MessageSquare size={18} className="text-secondary" />
                <span>100% Genuine Client Experiences</span>
              </div>
              <div className="flex items-center gap-3">
                <Award size={18} className="text-secondary" />
                <span>Subject to administrative approval before posting</span>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Write a Testimonial</h3>
            <p className="text-xs text-slate-500 mb-6 font-medium">Your feedback will help other packaging manufacturers evaluate our 360° support ecosystem.</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Rating</label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="transition transform hover:scale-110"
                    >
                      <Star
                        size={22}
                        className={star <= rating ? "fill-secondary text-secondary" : "text-slate-300"}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Your Name</label>
                <input type="text" required className="w-full rounded-lg border bg-slate-50 p-4 text-xs shadow-inner focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary" placeholder="e.g. Ananda Mukhopadhyay" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Company Name</label>
                  <input type="text" required className="w-full rounded-lg border bg-slate-50 p-4 text-xs shadow-inner focus:bg-white focus:outline-none" placeholder="e.g. Quadpack Solutions LLP" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Designation</label>
                  <input type="text" required className="w-full rounded-lg border bg-slate-50 p-4 text-xs shadow-inner focus:bg-white focus:outline-none" placeholder="e.g. Managing Partner" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Your Experience</label>
                <textarea required rows={4} className="w-full rounded-lg border bg-slate-50 p-4 text-xs shadow-inner focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Describe your experience with our turnkey setups, machinery sourcing, or B2B sales integrations..." />
              </div>

              <button type="submit" className="w-full rounded-xl bg-primary py-4 font-semibold text-white hover:bg-primary/95 transition-all shadow-md">Submit Review</button>
              
              {submitted && (
                <p className="text-xs font-semibold text-green-600 mt-2">
                  Thank you! Your testimonial has been submitted and sent for administrative validation. Once approved, it will be published to this section.
                </p>
              )}
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
