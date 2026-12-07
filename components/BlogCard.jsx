const categoryStyles = {
  Technology: "bg-blue-600",
  Lifestyle: "bg-emerald-600",
  Health: "bg-orange-500",
  Education: "bg-violet-600",
};

export default function BlogCard({ post }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-48 overflow-hidden bg-slate-100 sm:h-44">
        <img src={post.image} alt={post.imageAlt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" style={{ objectPosition: post.imagePosition }} />
        <span className={`absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold text-white shadow ${categoryStyles[post.category] || "bg-blue-600"}`}>{post.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-extrabold leading-snug text-slate-900 transition group-hover:text-blue-700">{post.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-7 text-slate-500">{post.description}</p>
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-[11px] font-medium text-slate-400">
          <span className="flex items-center gap-1.5"><span aria-hidden="true">▦</span>{post.date}</span>
          <span className="flex items-center gap-1.5"><span aria-hidden="true">◷</span>{post.readTime}</span>
        </div>
      </div>
    </article>
  );
}
