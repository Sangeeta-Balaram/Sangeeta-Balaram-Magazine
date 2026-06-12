import Link from "next/link";

export default function ArchivesPage() {
  return (
    <main className="min-h-screen bg-[#fafaf9]">
      {/* ===== NAV ===== */}
      <nav className="w-full border-b border-[#5a0000]/20 sticky top-0 bg-[#5a0000] text-white z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex items-center justify-between">
          <h1 className="uppercase tracking-[0.2em] text-xs text-white">Sangeeta Balaram</h1>
          <div className="hidden md:flex gap-10 text-sm text-white">
            <Link href="/" className="text-white/70 hover:text-white transition">Home</Link>
            <Link href="/about" className="text-white/70 hover:text-white transition">About</Link>
            <Link href="/experiments" className="text-white/70 hover:text-white transition">Experiments</Link>
            <Link href="/archives" className="text-white">Archives</Link>
            <Link href="/#guestbook" className="text-white/70 hover:text-white transition">Guestbook</Link>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="relative bg-[#fbfcef] px-6 lg:px-12 pt-20 pb-20">
        <div className="max-w-6xl mx-auto">
          <p className="font-bd-script text-3xl md:text-4xl text-[#691f2e] ml-48 md:ml-72" style={{ transform: "rotate(-10deg) translateY(-24px)" }}>
            Archives
          </p>
          <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl leading-[1.3] tracking-[-0.02em] text-center mt-6">
            <span className="text-[#2D211D]">For thoughts that deserved</span>
            <br />
            <span className="text-[#691f2e] italic font-bold uppercase">a longer shelf life.</span>
          </h2>
        </div>
      </section>

      {/* ===== SHELF LIFE ===== */}
      <section className="relative bg-[#e8dcc4]/30 px-6 lg:px-12 py-20">
        <div className="max-w-4xl mx-auto space-y-12">
          <div>
            <p className="font-bd-script text-xl md:text-2xl text-[#691f2e]" style={{ transform: "rotate(-8deg) translateX(-10px)" }}>Shelf Life</p>
            <div className="mt-6 space-y-6">
              {[
                { title: "On Letting Go of Perfect", date: "March 2026" },
                { title: "The Art of Showing Up", date: "February 2026" },
                { title: "Why I Write", date: "January 2026" },
                { title: "Analog Tools, Digital Minds", date: "December 2025" },
              ].map((item) => (
                <div key={item.title} className="border-b border-[#691f2e]/10 pb-4 flex justify-between items-end">
                  <span className="font-serif text-lg md:text-xl text-[#2D211D]">{item.title}</span>
                  <span className="text-[0.5rem] uppercase tracking-[0.2em] text-[#6E2525]/40 font-[550] shrink-0 ml-4">{item.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FIELD NOTES ===== */}
      <section className="relative bg-[#fbfcef] px-6 lg:px-12 py-20">
        <div className="max-w-4xl mx-auto space-y-12">
          <div>
            <p className="font-bd-script text-xl md:text-2xl text-[#691f2e]" style={{ transform: "rotate(-8deg) translateX(-10px)" }}>Field Notes</p>
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              {[
                { label: "Kerala", desc: "Backwaters, typewriters, and the smell of rain on dry earth." },
                { label: "Tokyo", desc: "The city that taught me solitude is not the same as loneliness." },
                { label: "Mumbai Local", desc: "Every commute is a short story waiting to be written." },
                { label: "My Desk", desc: "The most traveled place in my universe." },
              ].map((item) => (
                <div key={item.label} className="border-l-2 border-[#691f2e]/15 pl-4">
                  <p className="text-[0.55rem] uppercase tracking-[0.25em] text-[#691f2e]/40 font-[550]">{item.label}</p>
                  <p className="mt-1 text-sm leading-6 text-[#6E2525]/80">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== READING ROOM ===== */}
      <section className="relative bg-[#e8dcc4]/30 px-6 lg:px-12 py-20">
        <div className="max-w-4xl mx-auto space-y-12">
          <div>
            <p className="font-bd-script text-xl md:text-2xl text-[#691f2e]" style={{ transform: "rotate(-8deg) translateX(-10px)" }}>Reading Room</p>
            <div className="mt-6 space-y-6">
              {[
                { book: "The Way of the Water Priestess", author: "—" },
                { book: "Bird by Bird", author: "Anne Lamott" },
                { book: "The Art of Loving", author: "Erich Fromm" },
                { book: "A Psalm for the Wild-Built", author: "Becky Chambers" },
              ].map((item) => (
                <div key={item.book} className="flex items-center gap-4">
                  <span className="w-2 h-2 rounded-full bg-[#691f2e]/20 shrink-0" />
                  <div>
                    <span className="font-serif text-base md:text-lg text-[#2D211D]">{item.book}</span>
                    <span className="text-xs text-[#6E2525]/50 ml-2">{item.author}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="relative bg-[#5a0000] text-white py-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.2] tracking-[-0.02em] text-center">
            <span className="text-[#e8dcc4] italic font-bold uppercase">We are all archives</span>
            <br />
            <span className="text-[#e8dcc4]/80">in progress.</span>
          </h2>

          <div className="flex flex-wrap justify-center gap-x-10 gap-y-3 mt-12 text-xs uppercase tracking-[0.2em] text-white font-[550]">
            <a href="/" className="hover:text-white/80 transition">Home</a>
            <a href="/experiments" className="hover:text-white/80 transition">Experiments</a>
            <a href="/archives" className="hover:text-white/80 transition">Archives</a>
            <a href="/#guestbook" className="hover:text-white/80 transition">Guest Book</a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 w-screen overflow-hidden">
          <p className="font-serif text-[clamp(3rem,21vw,21rem)] text-white/15 leading-[0.85] select-none whitespace-nowrap -ml-1">
            SANGEETA
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 lg:px-12 mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs uppercase tracking-[0.2em] text-white font-[550]">
          <a href="#" className="hover:text-white/60 transition">Privacy</a>
          <span className="text-white/30">/</span>
          <a href="#" className="hover:text-white/60 transition">Terms of Use</a>
          <span className="text-white/30">/</span>
          <span>&copy; 2026 Sangeeta Balaram</span>
          <span className="text-white/30">/</span>
          <span>
            Made with <span className="text-[#e8dcc4] text-base">&hearts;</span> by{" "}
            <a href="https://www.thereviereestudios.in" target="_blank" rel="noopener noreferrer" className="hover:text-white/60 transition">
              The Revieree Studios
            </a>
          </span>
        </div>
      </footer>
    </main>
  );
}
