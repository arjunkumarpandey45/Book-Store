import React from "react";
import { Link } from "react-router-dom";

export default function AboutBookStore() {
  return (
    <>
    
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
    
      <section className="max-w-6xl mx-auto px-6 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
              Pages & Prose — A Neighbourhood Bookstore
            </h1>
            <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-xl">
              Curated fiction, non-fiction and children's books. Quiet corners to
              read, expert staff to recommend, and community events that matter.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/course"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-md shadow-sm transition"
              >
                Browse Collection
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>

            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md">
            <figure className="w-full h-56 md:h-64 bg-gradient-to-red from-orange-100 to-pink-100 dark:from-gray-800 dark:to-gray-700 rounded-xl flex items-center justify-center">
              {/* simple decorative book stack */}
              <svg className="w-40 h-40" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="6" y="14" width="52" height="8" rx="1.5" fill="#FDE68A"/>
                <rect x="8" y="26" width="48" height="8" rx="1.5" fill="#FDBA74"/>
                <rect x="10" y="38" width="44" height="8" rx="1.5" fill="#FCA5A5"/>
              </svg>
            </figure>
            <figcaption className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Local picks, staff favourites, and new releases — refreshed weekly.
            </figcaption>
          </div>
        </div>
      </section>

      {/* MISSION & VALUES */}
      <section className="bg-white dark:bg-gray-800 border-t border-b border-gray-100 dark:border-gray-700">
        <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold">Our Mission</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              Make reading accessible and enjoyable — build connection through stories,
              support local authors, and host events that bring people together.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">What We Offer</h3>
            <ul className="mt-2 text-gray-600 dark:text-gray-300 space-y-2">
              <li>— Carefully curated book selections</li>
              <li>— Author talks, readings, and children's hours</li>
              <li>— Membership discounts & gift-wrapping service</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Community First</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              We partner with schools, charities and indie authors to make literature a
              shared resource, not a commodity.
            </p>
          </div>
        </div>
      </section>

     

      {/* TEAM */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold">The Team</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-300">Small team. Big love for books.</p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { name: "Arjun Pandey", role: "Store Manager" },
            { name: "Beast", role: "Curator & Events" },
            { name: "Lucky", role: "Children's Programs" },
          ].map((p) => (
            <article key={p.name} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-xl font-semibold">
                {p.name.split(" ").map(n => n[0]).slice(0,2).join("")}
              </div>
              <div>
                <div className="font-semibold">{p.name}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{p.role}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-red from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 p-8 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold">Visit us or shop online</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300">Free local delivery for orders above ₹999. Gift cards available.</p>
          </div>
          <div className="flex gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-transparent bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 shadow-sm">
              Contact Us
            </Link>
            <Link to="/course" className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 shadow">
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-12 border-t border-gray-100 dark:border-gray-700">
        <div className="max-w-6xl mx-auto px-6 py-6 text-sm text-gray-500 dark:text-gray-400 flex flex-col md:flex-row justify-between items-center">
          <div>© {new Date().getFullYear()} Pages & Prose — All rights reserved.</div>
          <div className="mt-3 md:mt-0 flex gap-4">
            <Link to="/privacy" className="hover:underline">Privacy</Link>
            <Link to="/terms" className="hover:underline">Terms</Link>
            <Link to="/contact" className="hover:underline">Contact</Link>
          </div>
        </div>
      </footer>
    </main>
    </>
  );
}
