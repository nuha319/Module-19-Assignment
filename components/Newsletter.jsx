"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }
    setMessage("Thank you for subscribing! This demo does not send emails to a mailing service.");
    setEmail("");
  }

  return (
    <section id="newsletter" className="page-container py-12 sm:py-16">
      <div className="relative overflow-hidden rounded-3xl bg-blue-50 px-6 py-9 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-12">
        <div className="pointer-events-none absolute -right-12 -top-20 h-52 w-52 rounded-full bg-blue-100/80 blur-2xl" />
        <div className="relative flex items-center gap-4">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white text-3xl shadow-sm" aria-hidden="true">✉</div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">Subscribe to Our Newsletter</h2>
            <p className="mt-1 max-w-lg text-sm leading-6 text-slate-600">নতুন লেখা ও অনুপ্রেরণামূলক গল্পের আপডেট পেতে আমাদের সঙ্গে থাকুন।</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="relative mt-6 flex w-full flex-col gap-2 sm:flex-row lg:mt-0 lg:max-w-md">
          <label htmlFor="newsletter-email" className="sr-only">Your email address</label>
          <input id="newsletter-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email address" className="min-w-0 flex-1 rounded-full border border-blue-100 bg-white px-5 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100" />
          <button type="submit" className="rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700">Subscribe</button>
          {message && <p role="status" className="text-xs text-slate-600 sm:absolute sm:-bottom-7 sm:left-4">{message}</p>}
        </form>
      </div>
    </section>
  );
}
