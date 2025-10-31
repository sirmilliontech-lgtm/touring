import React from "react";

export default function Newsletter() {
  return (
    <section
      id="newsletter"
      className="py-16 bg-[var(--color-primary)] text-white text-center"
    >
      <div className="container mx-auto px-6 max-w-2xl">
        <h2 className="text-2xl font-semibold mb-4">Join Our Travel Tribe</h2>
        <p className="mb-6 text-sm text-white/80">
          Subscribe to receive exclusive travel offers, adventure tips, and new
          tour updates from Afrikaan Heartland Adventures.
        </p>

        <form
          className="flex flex-col sm:flex-row gap-4 justify-center"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full sm:w-2/3 px-4 py-3 rounded-full text-gray-800 focus:outline-none"
            required
          />
          <button
            type="submit"
            className="btn-outline border-white hover:bg-white hover:text-[var(--color-primary)] px-8 py-3 rounded-full transition-all"
          >
            Subscribe
          </button>
        </form>

        <div className="flex justify-center gap-6 mt-8 text-white text-xl">
          <a href="#" aria-label="Instagram">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#" aria-label="Facebook">
            <i className="fab fa-facebook"></i>
          </a>
          <a href="#" aria-label="TikTok">
            <i className="fab fa-tiktok"></i>
          </a>
          <a href="https://wa.me/" aria-label="WhatsApp">
            <i className="fab fa-whatsapp"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
