import Link from "next/link";

export default function ExperimentsPage() {
  return (
    <main className="min-h-screen bg-[#fafaf9]">
      {/* ===== NAV ===== */}
      <nav className="w-full border-b border-[#5a0000]/20 sticky top-0 bg-[#5a0000] text-white z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex items-center justify-between">
          <h1 className="uppercase tracking-[0.2em] text-xs text-white">Sangeeta Balaram</h1>
          <div className="hidden md:flex gap-10 text-sm text-white">
            <Link href="/" className="text-white/70 hover:text-white transition">Home</Link>
            <Link href="/about" className="text-white/70 hover:text-white transition">About</Link>
            <Link href="/experiments" className="text-white">Experiments</Link>
            <div className="relative group">
              <Link href="/archives" className="text-white/70 hover:text-white transition">Archives</Link>
              <div className="absolute top-full left-0 pt-2 hidden group-hover:block">
                <div className="bg-[#6a1010] border border-[#7a2020] rounded-md shadow-lg p-3 min-w-[160px] flex flex-col gap-2 text-xs text-white">
                  <Link href="/archives#shelf-life" className="hover:text-[#f5d6d0] transition">Shelf Life</Link>
                  <Link href="/archives#field-notes" className="hover:text-[#f5d6d0] transition">Field Notes</Link>
                  <Link href="/archives#reading-room" className="hover:text-[#f5d6d0] transition">Reading Room</Link>
                  <Link href="/archives#notes" className="hover:text-[#f5d6d0] transition">Notes</Link>
                  <Link href="/archives#now" className="hover:text-[#f5d6d0] transition">Now</Link>
                </div>
              </div>
            </div>
            <Link href="/#guestbook" className="text-white/70 hover:text-white transition">Guestbook</Link>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="relative bg-[#c9998b] px-6 lg:px-12 pt-20 pb-20">
        <div className="max-w-6xl mx-auto">
          <p className="font-bd-script text-3xl md:text-4xl text-[#691f2e] ml-48 md:ml-72" style={{ transform: "rotate(-10deg) translateY(-24px)" }}>
            Experiments
          </p>
          <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl leading-[1.3] tracking-[-0.02em] text-center mt-6">
            <span className="text-[#691f2e] italic font-bold">Things I tried</span>
            <br />
            <span className="text-[#691f2e]">just to see what would happen.</span>
          </h2>
        </div>
      </section>

      {/* ===== CONTENT ===== */}
      <section className="relative bg-[#fbfcef] px-6 lg:px-12 py-20">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="border-l-2 border-[#691f2e]/20 pl-8">
            <p className="text-[0.55rem] uppercase tracking-[0.25em] text-[#691f2e]/40 font-[550]">Experiment 01</p>
            <h3 className="font-serif text-2xl md:text-3xl text-[#2D211D] mt-2">The One Where I Built This</h3>
            <p className="mt-4 text-sm md:text-base leading-7 text-[#6E2525]/80">
              This website itself is an experiment. Every section, every torn edge, every floating
              comment — I wanted to see if a digital space could feel as warm and tactile as a
              physical magazine you might find in a small bookstore.
            </p>
          </div>

          <div className="border-l-2 border-[#691f2e]/20 pl-8">
            <p className="text-[0.55rem] uppercase tracking-[0.25em] text-[#691f2e]/40 font-[550]">Experiment 02</p>
            <h3 className="font-serif text-2xl md:text-3xl text-[#2D211D] mt-2">Writing in Public</h3>
            <p className="mt-4 text-sm md:text-base leading-7 text-[#6E2525]/80">
              Putting raw thoughts out before they are polished. It is terrifying and liberating in
              equal measure. Some of these might become essays. Some might stay here, unfinished.
            </p>
          </div>

          <div className="border-l-2 border-[#691f2e]/20 pl-8">
            <p className="text-[0.55rem] uppercase tracking-[0.25em] text-[#691f2e]/40 font-[550]">Experiment 03</p>
            <h3 className="font-serif text-2xl md:text-3xl text-[#2D211D] mt-2">Code as Creative Medium</h3>
            <p className="mt-4 text-sm md:text-base leading-7 text-[#6E2525]/80">
              I am learning to code not to build products, but to build little worlds. Every
              animation, hover effect, and layout quirk is a small creative decision. This page
              is as much a canvas as it is a website.
            </p>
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
