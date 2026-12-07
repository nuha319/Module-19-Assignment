"use client";

import { useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BlogCard from "../components/BlogCard";
import Newsletter from "../components/Newsletter";
import { posts } from "../data/posts";

const categories = ["All", "Technology", "Lifestyle", "Health", "Education"];

export default function HomePage() {
  const [searchValue, setSearchValue] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;
      const matchesSearch =
        !query ||
        [post.title, post.description, post.category].some((value) =>
          value.toLowerCase().includes(query),
        );
      return matchesCategory && matchesSearch;
    });
  }, [searchValue, activeCategory]);

  return (
    <>
      <Header searchValue={searchValue} onSearchChange={setSearchValue} />
      <main>
        <section
          id="home"
          className="relative isolate overflow-hidden bg-gradient-to-r from-blue-50 via-[#f2f7ff] to-indigo-50"
        >
          <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-36 left-1/3 h-72 w-72 rounded-full bg-indigo-100/70 blur-3xl" />
          <div className="page-container relative grid min-h-[390px] items-center gap-8 py-14 md:grid-cols-[1.05fr_0.95fr] md:py-16 lg:min-h-[430px]">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold text-blue-700 shadow-sm">
                Welcome to BlogVista
              </span>
              <h1 className="mt-5 text-4xl font-black leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[58px]">
                Read. Learn. <span className="text-blue-600">Grow.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                নতুন কিছু জানুন, নিজের ভাবনাকে সমৃদ্ধ করুন এবং প্রতিদিন আবিষ্কার
                করুন নতুন সম্ভাবনা।
              </p>
              <a
                href="#blogs"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Explore Blogs <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="relative mx-auto w-full max-w-[510px]">
              <div className="absolute -left-5 top-8 h-24 w-24 rounded-full bg-blue-200/60 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/70 p-3 shadow-[0_24px_70px_rgba(37,99,235,0.13)]">
                <img
                  src="/hero-illustration.svg"
                  alt="Notebook, pen and coffee on a desk"
                  className="h-[230px] w-full rounded-[1.5rem] object-cover sm:h-[270px]"
                />
                <div className="absolute bottom-7 left-7 rounded-2xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
                    Ideas worth sharing
                  </p>
                  <p className="mt-1 text-sm font-extrabold text-slate-900">
                    Your next read starts here.
                  </p>
                </div>
              </div>
              <span
                className="absolute -right-3 -top-4 grid h-12 w-12 place-items-center rounded-2xl bg-blue-600 text-xl text-white shadow-lg shadow-blue-200"
                aria-hidden="true"
              >
                ✦
              </span>
            </div>
          </div>
        </section>

        <section id="about" className="page-container py-9 sm:py-11">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker">A space for curious minds</p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Stories, knowledge & fresh perspectives
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              BlogVista is a place to explore useful ideas across technology,
              lifestyle, health and education. Find something interesting, learn
              something new, and keep growing.
            </p>
          </div>
        </section>

        <section
          id="blogs"
          className="page-container scroll-mt-24 pb-8 pt-5 sm:pb-12"
        >
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-kicker">Explore the collection</p>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Latest Blogs
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Fresh reads for your everyday curiosity.
            </p>
          </div>

          <div
            id="categories"
            className="mb-6 flex scroll-mt-28 flex-wrap gap-2"
            aria-label="Filter blogs by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${activeCategory === category ? "bg-blue-600 text-white shadow-sm shadow-blue-200" : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-700"}`}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredPosts.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {filteredPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-14 text-center">
              <p className="text-lg font-bold text-slate-800">No blogs found</p>
              <p className="mt-2 text-sm text-slate-500">
                Try another search term or select a different category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchValue("");
                  setActiveCategory("All");
                }}
                className="mt-4 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
