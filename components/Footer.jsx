import Link from "next/link";

const quickLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Blogs", "#blogs"],
  ["Categories", "#categories"],
  ["Contact", "#contact"],
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#101a35] text-white">
      <div className="page-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-16">
        <div>
          <Link
            href="#home"
            className="inline-flex items-center gap-2.5 text-xl font-extrabold"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-500 text-lg">
              ✎
            </span>
            Blog<span className="text-blue-300">Vista</span>
          </Link>

          <p className="mt-3 max-w-xs text-sm leading-7 text-slate-300">
            Read. Learn. Grow. Discover fresh ideas and stories that inspire you
            to see the world differently.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold">Quick Links</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
            {quickLinks.map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  className="text-sm text-slate-300 transition hover:text-white"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold">Follow Us</h2>
          <p className="mt-4 text-sm leading-6 text-slate-300">
            Stay connected for new stories, ideas and updates.
          </p>

          <div className="mt-4 flex gap-3">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="grid h-9 w-9 place-items-center rounded-full bg-blue-600 text-sm font-bold transition hover:-translate-y-1 hover:bg-blue-500"
            >
              f
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-pink-500 to-orange-400 transition hover:-translate-y-1"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-none stroke-current"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="18"
                  cy="6"
                  r="1"
                  className="fill-current stroke-none"
                />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="grid h-9 w-9 place-items-center rounded-full bg-red-600 text-xs font-bold transition hover:-translate-y-1"
            >
              ▶
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-9 w-9 place-items-center rounded-full bg-sky-600 transition hover:-translate-y-1"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-current"
              >
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.44c.98 0 1.79-.77 1.79-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="page-container flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} BlogVista. All rights reserved.
          </span>
          <span>Made for curious minds.</span>
        </div>
      </div>
    </footer>
  );
}
