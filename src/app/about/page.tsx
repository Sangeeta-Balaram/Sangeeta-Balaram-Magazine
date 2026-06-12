import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#fafaf9]">
      {/* ===== NAV ===== */}
      <nav className="w-full border-b border-[#5a0000]/20 sticky top-0 bg-[#5a0000] text-white z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex items-center justify-between">
          <h1 className="uppercase tracking-[0.2em] text-xs text-white">Sangeeta Balaram</h1>
          <div className="hidden md:flex gap-10 text-sm text-white">
            <Link href="/" className="text-white/70 hover:text-white transition">Home</Link>
            <Link href="/about" className="text-white">About</Link>
            <Link href="/experiments" className="text-white/70 hover:text-white transition">Experiments</Link>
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
      <section className="relative bg-[#fbfcef] px-6 lg:px-12 pt-20 pb-20">
        <div className="max-w-6xl mx-auto">
          <p className="font-bd-script text-3xl md:text-4xl text-[#691f2e] ml-48 md:ml-72" style={{ transform: "rotate(-10deg) translateY(-24px)" }}>
            About
          </p>
          <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl leading-[1.3] tracking-[-0.02em] text-center mt-6">
            <span className="text-[#2D211D]">The woman behind</span>
            <br />
            <span className="text-[#691f2e] italic font-bold uppercase">the tabs.</span>
          </h2>
        </div>
      </section>

      {/* ===== BIO ===== */}
      <section className="relative bg-white px-6 lg:px-12 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="w-56 shrink-0 bg-[#e8dcc4]/50 rounded-lg overflow-hidden flex items-center justify-center min-h-[200px]">
              <span className="font-serif text-6xl md:text-7xl text-[#691f2e]/30">SB</span>
            </div>
            <div className="space-y-4 text-sm md:text-base leading-7 text-[#6E2525]/80 text-justify">
              <p>
                Sangeeta Balaram is an entrepreneur, creative strategist, and storyteller
                passionate about building brands that create meaningful impact. With a
                multidisciplinary background spanning marketing, branding, content creation,
                design, and business development, she brings together creativity and strategy
                to help ideas evolve into experiences people remember.
              </p>
              <p>
                Beyond her professional work, Sangeeta is deeply drawn to the arts and the
                simple joys of life. She enjoys gardening, painting, traveling, cooking,
                reading, writing, and creating content for digital platforms. She is equally
                fascinated by emerging technologies and is continuously expanding her
                knowledge in areas such as full-stack development and artificial intelligence.
              </p>
              <p>
                A lifelong learner and dreamer, Sangeeta believes in reinventing oneself,
                embracing curiosity, and building a life rooted in purpose. Whether she is
                developing a brand strategy, writing a book, creating content, or exploring a
                new idea, she brings empathy, imagination, and intention to everything she
                does.
              </p>
              <p>
                Her journey is guided by one simple belief: the most meaningful work is
                created when creativity serves people, not just markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VENTURES ===== */}
      <section id="ventures" className="relative bg-[#fbfcef] px-6 lg:px-12 py-20">
        <div className="max-w-4xl mx-auto">
          <p className="font-bd-script text-xl md:text-2xl text-[#691f2e]" style={{ transform: "rotate(-8deg) translateX(-10px)" }}>Ventures</p>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#691f2e]/10 rounded-lg p-8">
              <h3 className="font-serif text-lg md:text-xl text-[#2D211D]">Revieree Studios</h3>
              <p className="mt-3 text-sm leading-6 text-[#6E2525]/80">
                A creative studio that builds digital spaces, brands, and stories for people who
                refuse to fit in boxes.
              </p>
              <a href="https://vendor.thereviereestudios.in" target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-xs uppercase tracking-[0.15em] text-[#691f2e] font-[550] hover:text-[#4e101c] transition">
                Visit site &rarr;
              </a>
            </div>
            <div className="bg-white border border-[#691f2e]/10 rounded-lg p-8">
              <h3 className="font-serif text-lg md:text-xl text-[#2D211D]">Revieree Shop</h3>
              <p className="mt-3 text-sm leading-6 text-[#6E2525]/80">
                Curated goods for the curious mind. Stationery, prints, and things that make
                analog life feel intentional.
              </p>
              <a href="https://revieree.shop" target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-xs uppercase tracking-[0.15em] text-[#691f2e] font-[550] hover:text-[#4e101c] transition">
                Visit shop &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== GHOST WRITING ===== */}
      <section id="ghost-writing" className="relative bg-white px-6 lg:px-12 py-20">
        <div className="max-w-4xl mx-auto">
          <p className="font-bd-script text-xl md:text-2xl text-[#691f2e]" style={{ transform: "rotate(-8deg) translateX(-10px)" }}>Ghost Writing</p>
          <p className="mt-6 font-serif text-lg md:text-xl text-[#2D211D] leading-relaxed">
            &ldquo;Your story and <strong>name</strong>, I write the <strong>rest</strong>.&rdquo;
          </p>
          <p className="mt-4 text-sm md:text-base leading-7 text-[#6E2525]/80">
            I help founders, creators, and professionals find their voice in writing — from
            newsletters and LinkedIn posts to website copy and personal essays. No fluff,
            just honest words that sound like you.
          </p>
          <a href="/#guestbook" className="inline-block mt-6 text-xs uppercase tracking-[0.15em] text-[#691f2e] font-[550] hover:text-[#4e101c] transition">
            Work with me &rarr;
          </a>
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
