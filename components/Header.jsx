"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header({ searchValue, onSearchChange }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Blogs", "#blogs"],
    ["Categories", "#categories"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="page-container flex min-h-[76px] items-center justify-between gap-5">
        <Link href="#home" onClick={closeMenu} className="flex shrink-0 items-center gap-2.5" aria-label="BlogVista home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-xl font-black text-white shadow-md shadow-blue-200">✎</span>
          <span className="text-[21px] font-extrabold tracking-tight text-slate-900">Blog<span className="text-blue-600">Vista</span></span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {links.map(([label, href], index) => (
            <a key={label} href={href} className={index === 0 ? "rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-200" : "nav-link"}>{label}</a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <label className="flex w-44 items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2.5 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
            <span className="text-slate-400" aria-hidden="true">⌕</span>
            <input value={searchValue} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search blogs..." aria-label="Search blogs" className="min-w-0 w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400" />
          </label>
          <a href="#newsletter" className="rounded-full bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-700">Subscribe</a>
        </div>

        <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-xl text-slate-700 lg:hidden">
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 shadow-lg lg:hidden">
          <nav className="page-container flex flex-col gap-4" aria-label="Mobile navigation">
            {links.map(([label, href]) => <a key={label} href={href} onClick={closeMenu} className="text-sm font-semibold text-slate-700 hover:text-blue-700">{label}</a>)}
            <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
              <span className="text-slate-400" aria-hidden="true">⌕</span>
              <input value={searchValue} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search blogs..." aria-label="Search blogs" className="w-full bg-transparent text-sm outline-none" />
            </label>
            <a href="#newsletter" onClick={closeMenu} className="rounded-full bg-blue-600 px-4 py-3 text-center text-sm font-bold text-white">Subscribe to newsletter</a>
          </nav>
        </div>
      )}
    </header>
  );
}
