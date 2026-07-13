"use client";
import Container from "../layout/Container";

export default function Map() {
  return (
    <section className="bg-white pb-24 border-b border-slate-100">
      <Container>
        <div className="mb-12 text-center">
          <span className="font-bold uppercase tracking-widest text-primary">Find Us</span>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl leading-tight">Visit Our Office</h2>
          <p className="mt-6 text-sm leading-relaxed text-slate-600">We welcome partners and clients to our registered headquarters in Bengaluru to discuss turnkey packaging setups or B2B sales pipelines.</p>
        </div>
        <div className="w-full h-96 rounded-3xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100 relative">
          <iframe
            title="Office Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9751147754433!2d77.5945627!3d12.9715987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
            className="w-full h-full border-0"
            allowFullScreen={false}
            loading="lazy"
          />
        </div>
      </Container>
    </section>
  );
}
