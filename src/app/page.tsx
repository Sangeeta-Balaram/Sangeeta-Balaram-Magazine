import Link from "next/link";
import ScrollIcons from "./scroll-icons";
import Reveal from "./reveal";
import GhostBook from "./ghost-book";
import GuestBook from "./guestbook";

const Arrow = ({ className, dir = "right" }: { className?: string; dir?: "right" | "left" | "up" | "down" }) => {
  const paths: Record<string, string> = {
    right: "M5 18 C25 34, 50 34, 70 18",
    left: "M75 18 C55 34, 30 34, 10 18",
    down: "M18 5 C34 25, 34 50, 18 70",
    up: "M18 75 C34 55, 34 30, 18 10",
  };
  const tips: Record<string, string> = {
    right: "M66,10 80,18 66,26",
    left: "M14,10 0,18 14,26",
    down: "M10,66 18,80 26,66",
    up: "M10,14 18,0 26,14",
  };
  const knots: Record<string, string> = {
    right: "M3,16 C0,14 3,10 6,16 C3,20 0,18 3,16",
    left: "M77,16 C80,14 77,10 74,16 C77,20 80,18 77,16",
    down: "M16,3 C14,0 10,3 16,6 C20,3 18,0 16,3",
    up: "M16,77 C14,80 10,77 16,74 C20,77 18,80 16,77",
  };
  const views: Record<string, string> = {
    right: "0 0 85 36",
    left: "0 0 85 36",
    down: "0 0 36 85",
    up: "0 0 36 85",
  };
  return (
    <svg className={`${className} shrink-0`} width="80" height="40" viewBox={views[dir]} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d={paths[dir]} stroke="#691f2e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <polygon points={tips[dir]} fill="#691f2e" />
      <path d={knots[dir]} stroke="#691f2e" strokeWidth="1.8" fill="none" />
    </svg>
  );
};

const Marginalia = ({ label, text, className }: { label: string; text: string; className?: string }) => (
  <div className={`absolute ${className} max-w-[220px]`}>
    <div className="bg-white border-l-4 border-[#C73B2B] p-5 shadow-[2px_3px_0_rgba(0,0,0,0.06)] rotate-[-0.5deg]">
      <span className="text-[#C73B2B] text-[0.6rem] uppercase tracking-[0.15em] font-sans font-[550] block mb-1.5">{label}</span>
      <p className="font-serif text-sm leading-relaxed text-[#6E2525]">{text}</p>
    </div>
  </div>
);

const PaperCutout = ({ className }: { className?: string }) => (
  <div className={`${className} relative`}>
    <div className="aspect-[4/3] bg-[#e8e4df] [clip-path:polygon(0%_5%,_95%_0%,_100%_95%,_5%_100%)] rotate-[-0.5deg] shadow-lg">
      <div className="w-full h-full flex items-center justify-center text-[#c5beb5] font-serif italic text-lg">
        [ paper cutout ]
      </div>
    </div>
  </div>
);

export default function HomePage() {
  return (
    <main className="bg-white text-[#6E2525] font-sans">

      {/* ===== NAV ===== */}
      <nav className="w-full border-b border-[#5a0000]/20 sticky top-0 bg-[#5a0000] text-white z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex items-center justify-between">
          <h1 className="uppercase tracking-[0.2em] text-xs text-white">Sangeeta Balaram</h1>
          <div className="hidden md:flex gap-10 text-sm text-white">
            <Link href="/" className="text-white">Home</Link>
            <Link href="/about" className="text-white">About</Link>
            <Link href="/experiments" className="text-white">Experiments</Link>
            <Link href="/archives" className="text-white">Archives</Link>
            <Link href="/#guestbook" className="text-white">Guestbook</Link>
          </div>
        </div>
      </nav>

      {/* ===== HERO / BANNER ===== */}
      <section id="home" className="relative w-full min-h-screen flex flex-col overflow-hidden" style={{ background: "linear-gradient(160deg, #d7c8b8 0%, #e2dcd7 100%)" }}>
        <div className="relative z-20 pt-8 pb-3 text-center px-4">
          <p className="text-[0.5rem] uppercase tracking-[0.35em] text-[#C73B2B]/40 font-sans">
            Personal Publication &mdash; Est. 2026
          </p>
          <h1 className="font-serif italic text-[2.2rem] sm:text-[3rem] md:text-[4rem] lg:text-[5.5rem] xl:text-[6.5rem] leading-[1] tracking-tight text-[#691f2e] whitespace-nowrap mt-1">
            I Am SANGEETA
          </h1>
        </div>
        <div className="absolute left-0 right-0 bottom-0" style={{
          top: "140px",
          backgroundImage: "url('/banner.png')",
          backgroundSize: "cover",
          backgroundPosition: "top",
          backgroundRepeat: "no-repeat",
          mixBlendMode: "multiply"
        }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none z-10" />
        <div className="relative z-20 flex-1">
          <div className="absolute top-36 left-[20%] flex items-start gap-2 max-w-[170px]" style={{ transform: "rotate(-3deg)" }}>
            <p className="font-instrument-serif uppercase tracking-[-0.01em] text-lg sm:text-xl md:text-2xl text-[#691f2e] leading-[1.3] font-[550]">Building unforgettable<br />brands</p>
            <Arrow dir="left" />
          </div>
          <div className="absolute top-16 right-[24%] flex items-start gap-1" style={{ transform: "rotate(2deg)" }}>
            <div className="-ml-8"><Arrow dir="right" /></div>
            <p className="font-instrument-serif uppercase tracking-[-0.01em] text-lg sm:text-xl md:text-2xl text-[#691f2e] leading-[1.3] font-[550]">Writing your<br />stories</p>
          </div>
          <div className="absolute bottom-36 left-[14%] flex items-start gap-2" style={{ transform: "rotate(4deg)" }}>
            <p className="font-instrument-serif uppercase tracking-[-0.01em] text-lg sm:text-xl md:text-2xl text-[#691f2e] leading-[1.3] font-[550]">Learning a new<br />thing everyday</p>
            <Arrow dir="left" />
          </div>
          <div className="absolute bottom-36 right-[12%] flex items-start gap-1" style={{ transform: "rotate(-2deg)" }}>
            <div className="-ml-8"><Arrow dir="right" /></div>
            <p className="font-instrument-serif uppercase tracking-[-0.01em] text-lg sm:text-xl md:text-2xl text-[#691f2e] leading-[1.3] font-[550]">Buying more<br />books than I<br />can read</p>
          </div>
          <div className="absolute bottom-6 left-6 md:left-10 z-20">
            <button className="bg-[#691f2e] text-white px-8 py-3 md:px-10 md:py-4 text-xs uppercase tracking-[0.25em] font-[550] rounded-full hover:bg-[#4e101c] transition">
              Enter The Archives
            </button>
          </div>
        </div>
      </section>

      {/* ===== THE WOMAN BEHIND THE TABS ===== */}
      <section id="about" className="relative bg-[#fbfcef] pb-16 lg:pt-16">
        <ScrollIcons />
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto">
            <p className="font-bd-script text-3xl md:text-4xl text-[#691f2e] -ml-1" style={{ transform: "rotate(-12deg) translateY(-72px) translateX(-40px)" }}>
              The woman behind the tabs
            </p>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.3] tracking-[-0.02em] text-center">
              <span className="text-[#691f2e] whitespace-nowrap">Not every <span className="italic font-bold uppercase">idea</span> deserves a <span className="italic font-bold uppercase">business</span>.</span>
              <br />
              <span className="text-[#C73B2B]">These <span className="italic font-bold uppercase">refused</span> to stay ideas.</span>
            </h2>
            <div className="absolute right-4 md:right-12 top-8 rotate-[-2deg] bg-[#e8dcc4] border border-[#c4b696] shadow-[2px_3px_6px_rgba(0,0,0,0.08)] px-5 py-3 max-w-[220px] z-10" style={{ clipPath: "polygon(0% 4%, 96% 0%, 100% 8%, 100% 92%, 97% 100%, 3% 96%, 0% 92%)" }}>
              <p className="font-serif text-xs italic text-[#5c4f3a] leading-relaxed">
                &ldquo;Currently reading 4 books <br />and a cereal box.&rdquo;
              </p>
            </div>
            <p className="mt-12 text-sm md:text-base leading-8 text-[#6E2525]/70 max-w-3xl mx-auto text-center">
              Filled with half-finished thoughts, future ventures, story ideas, observations from airports, and screenshots I&apos;ll never revisit.
              This website is where some of those things end up. A living archive of curiosity in motion.
            </p>
            </div>
          </div>
      </section>

      {/* Office image */}
      <div className="max-w-2xl mx-auto px-6 -my-8 relative z-10">
        <div className="rotate-[-0.6deg] shadow-lg" style={{ filter: "sepia(0.35) contrast(0.88) brightness(1.08)" }}>
          <div className="relative bg-[#8b7a67] p-2.5 [clip-path:polygon(0%_4%,_3%_0%,_8%_1%,_14%_0%,_19%_2%,_25%_0%,_31%_1%,_37%_0%,_43%_2%,_49%_0%,_55%_1%,_61%_0%,_67%_2%,_73%_0%,_79%_1%,_85%_0%,_91%_2%,_97%_0%,_100%_5%,_99%_11%,_100%_17%,_98%_23%,_100%_29%,_99%_35%,_100%_41%,_98%_47%,_100%_53%,_99%_59%,_100%_65%,_98%_71%,_100%_77%,_99%_83%,_100%_89%,_98%_95%,_100%_99%,_96%_100%,_91%_98%,_85%_100%,_79%_98%,_73%_100%,_67%_98%,_61%_100%,_55%_98%,_49%_100%,_43%_98%,_37%_100%,_31%_98%,_25%_100%,_19%_98%,_13%_100%,_8%_98%,_3%_100%,_0%_96%,_1%_90%,_0%_84%,_2%_78%,_0%_72%,_1%_66%,_0%_60%,_2%_54%,_0%_48%,_1%_42%,_0%_36%,_2%_30%,_0%_24%,_1%_18%,_0%_12%,_2%_6%)]">
            <div className="aspect-[4/3] overflow-hidden">
              <img src="/office.jpeg" alt="Office" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>



      {/* ===== VENTURES ===== */}
      <section id="brain-babies" className="relative bg-[#691f2e] px-6 lg:px-12 pt-28 pb-20">
        <div className="max-w-6xl mx-auto">
        <p className="font-bd-script text-3xl md:text-4xl text-white ml-28 md:ml-40" style={{ transform: "rotate(-10deg) translateY(-24px)" }}>
          My Brain Babies
        </p>
        <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl leading-[1.3] tracking-[-0.02em] text-center mt-6">
          <span className="text-[#e8dcc4]"><span className="italic font-bold uppercase">Daydreams</span> that pay rent.</span>
        </h2>
        
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {[
            ["Yasavri Multibiz", "Ventures across industries, bound by purpose."],
            ["The Revieree Studios", "Stories. Strategy. Design. Technology.", "https://vendor.thereviereestudios.in"],
            ["Revieree", "A fragrance house built around memory and the spaces we inhabit.", "https://revieree.shop"],
            ["Rev16", "Production house — photography & cinematography."],
          ].map((item, i) => {
            const [title, desc, url] = item.length === 3 ? item : [item[0], item[1], null];
            return (
            <Reveal key={title}>
            <div className="group cursor-pointer" style={{ transform: `rotate(${i % 2 === 0 ? "-2" : "2"}deg)` }}>
              <div className="relative bg-[#faf6ef] shadow-lg p-5 h-full flex flex-col [clip-path:polygon(0%_3%,_3%_0%,_8%_1%,_14%_0%,_19%_2%,_25%_0%,_31%_1%,_37%_0%,_43%_2%,_49%_0%,_55%_1%,_61%_0%,_67%_2%,_73%_0%,_79%_1%,_85%_0%,_91%_2%,_97%_0%,_100%_4%,_99%_10%,_100%_16%,_98%_22%,_100%_28%,_99%_34%,_100%_40%,_98%_46%,_100%_52%,_99%_58%,_100%_64%,_98%_70%,_100%_76%,_99%_82%,_100%_88%,_98%_94%,_100%_99%,_96%_100%,_91%_98%,_85%_100%,_79%_98%,_73%_100%,_67%_98%,_61%_100%,_55%_98%,_49%_100%,_43%_98%,_37%_100%,_31%_98%,_25%_100%,_19%_98%,_13%_100%,_8%_98%,_3%_100%,_0%_96%,_1%_90%,_0%_84%,_2%_78%,_0%_72%,_1%_66%,_0%_60%,_2%_54%,_0%_48%,_1%_42%,_0%_36%,_2%_30%,_0%_24%,_1%_18%,_0%_12%,_2%_6%)]"> 
                <div className="absolute -top-1 -right-1 w-16 h-3 bg-[#d4c8b8] opacity-40 rotate-[15deg]" />
                <span className="text-[0.55rem] uppercase tracking-[0.15em] text-[#C73B2B] font-[550] block mb-1">0{i + 1}</span>
                <h3 className="font-serif text-xl md:text-2xl leading-tight text-[#3a1a1a] group-hover:text-[#C73B2B] transition-colors">
                  {url ? <a href={url} target="_blank" rel="noopener noreferrer" className="hover:underline">{title}</a> : title}
                </h3>
                <p className="mt-2 text-xs md:text-sm leading-6 text-[#6E2525]/60 flex-1">{desc}</p>
              </div>
            </div>
            </Reveal>
          );})}
        </div>
        </div>
      </section>

      {/* ===== GHOST DEPARTMENT ===== */}
      <section id="ghost-writing" className="relative bg-[#fbfcef] text-[#2D211D] pt-0 md:pt-8 pb-28 md:pb-36">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 relative">
          <p className="font-bd-script text-3xl md:text-4xl text-[#691f2e] ml-4" style={{ transform: "rotate(-10deg) translateY(-36px)" }}>
            Ghost writing
          </p>
          <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl leading-[1.3] tracking-[-0.02em] mt-6 ml-8">
            <span className="text-[#691f2e] italic">Your </span><span className="text-[#691f2e] italic font-bold">story</span><span className="text-[#691f2e] italic"> and </span><span className="text-[#691f2e] italic font-bold">name</span><span className="text-[#691f2e] italic">, I write the rest.</span>
          </h2>
          <div className="absolute right-2 md:right-8 bottom-8 rotate-[-1deg] bg-[#e8dcc4] border border-[#c4b696] shadow-[2px_3px_6px_rgba(0,0,0,0.08)] px-5 py-3 max-w-[220px] z-10" style={{ clipPath: "polygon(0% 4%, 96% 0%, 100% 8%, 100% 92%, 97% 100%, 3% 96%, 0% 92%)" }}>
            <p className="font-serif text-xs italic text-[#5c4f3a] leading-relaxed">
              &ldquo;Currently reading 4 books <br />and a cereal box.&rdquo;
            </p>
          </div>
          <div className="mt-14">
            <GhostBook />
          </div>
        </div>
      </section>

      {/* ===== MARGINALIA NOTE 4 ===== */}
      <div className="relative max-w-7xl mx-auto px-6">
        <Marginalia
          label="Realisation"
          text="Most things take longer than expected. The good ones take even longer."
          className="left-4 md:left-12 top-0 z-20 hidden md:block"
        />
      </div>

      {/* ===== SECRET GOALS ===== */}
      <section id="secret-goals" className="relative bg-[#c9998b] px-6 lg:px-12 pt-28 pb-20">
        <div className="max-w-6xl mx-auto">
          <p className="font-bd-script text-3xl md:text-4xl text-[#691f2e] ml-48 md:ml-72" style={{ transform: "rotate(-10deg) translateY(-24px)" }}>
            Secret Goals
          </p>
          <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl leading-[1.3] tracking-[-0.02em] text-center mt-6">
            <span className="text-[#691f2e] italic font-bold">Things I am secretly</span>
            <br />
            <span className="text-[#691f2e]">trying to achieve.</span>
          </h2>

          <div className="mt-16 space-y-10 max-w-3xl mx-auto">
            {/* Row 1: text | image */}
            <div className="flex">
              <div className="flex-1 bg-white/90 border border-[#691f2e]/10 rounded-l-lg p-8 flex flex-col justify-center min-h-[360px]">
                <span className="text-[#C73B2B] font-mono text-[0.65rem] uppercase tracking-[0.15em] font-[550]">GOAL 01</span>
                <h3 className="font-serif text-xl md:text-2xl text-[#2D211D] mt-3">Fullstack Development</h3>
                <p className="mt-2 text-sm md:text-base leading-7 text-[#6E2525]/80">
                  Slowly figuring out how to make computers do what I want, not the other way around.
                </p>
              </div>
              <div className="flex-1 bg-[#e8dcc4]/40 border border-[#691f2e]/10 rounded-r-lg flex items-center justify-center min-h-[360px] overflow-hidden -ml-px">
                <img src="/fullstack.png" alt="Full Stack" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Row 2: image | text */}
            <div className="flex">
              <div className="flex-1 bg-[#e8dcc4]/40 border border-[#691f2e]/10 rounded-l-lg flex items-center justify-center min-h-[360px] overflow-hidden">
                <img src="/llb.png" alt="LLB" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 bg-white/90 border border-white/10 rounded-r-lg p-8 flex flex-col justify-center min-h-[360px] -ml-px">
                <span className="text-[#C73B2B] font-mono text-[0.65rem] uppercase tracking-[0.15em] font-[550]">GOAL 02</span>
                <h3 className="font-serif text-xl md:text-2xl text-[#2D211D] mt-3">LLB Preparation</h3>
                <p className="mt-2 text-sm md:text-base leading-7 text-[#6E2525]/80">
                  Trying to think like a lawyer without losing the storyteller in me. Turns out, both need pretty similar skills: a good argument and a compelling narrative.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ARCHIVES ===== */}
      <section id="archives" className="relative pt-0 pb-28 md:pb-36 bg-[#fbfcef]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <p className="font-bd-script text-3xl md:text-4xl text-[#691f2e] ml-28 md:ml-40" style={{ transform: "rotate(-10deg) translateY(-24px)" }}>
            Archives
          </p>
          <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl leading-[1.3] tracking-[-0.02em] text-center mt-6">
            <span className="text-[#2D211D]">For thoughts that deserved</span>
            <br />
            <span className="text-[#691f2e] italic font-bold uppercase">a longer shelf life.</span>
          </h2>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-5 gap-6 items-stretch">
            {["NOTES", "READING ROOM", "FIELD NOTES", "EXPERIMENTS", "ARCHIVES"].map((item, i) => (
              <div key={item} className="group cursor-pointer" style={{ transform: `rotate(${i % 2 === 0 ? "-1.5" : "1.5"}deg)` }}>
                <div className="relative bg-[#691f2e] shadow-lg p-6 h-full flex flex-col justify-between [clip-path:polygon(0%_4%,_3%_0%,_8%_1%,_14%_0%,_19%_2%,_25%_0%,_31%_1%,_37%_0%,_43%_2%,_49%_0%,_55%_1%,_61%_0%,_67%_2%,_73%_0%,_79%_1%,_85%_0%,_91%_2%,_97%_0%,_100%_5%,_99%_11%,_100%_17%,_98%_23%,_100%_29%,_99%_35%,_100%_41%,_98%_47%,_100%_53%,_99%_59%,_100%_65%,_98%_71%,_100%_77%,_99%_83%,_100%_89%,_98%_95%,_100%_99%,_96%_100%,_91%_98%,_85%_100%,_79%_98%,_73%_100%,_67%_98%,_61%_100%,_55%_98%,_49%_100%,_43%_98%,_37%_100%,_31%_98%,_25%_100%,_19%_98%,_13%_100%,_8%_98%,_3%_100%,_0%_96%,_1%_90%,_0%_84%,_2%_78%,_0%_72%,_1%_66%,_0%_60%,_2%_54%,_0%_48%,_1%_42%,_0%_36%,_2%_30%,_0%_24%,_1%_18%,_0%_12%,_2%_6%)]">
                  <div className="absolute -top-1 -right-1 w-12 h-2 bg-[#d4c8b8] opacity-20 rotate-[15deg]" />
                  <span className="text-[0.55rem] uppercase tracking-[0.15em] text-white/40 font-[550]">0{i + 1}</span>
                  <div>
                    <span className="font-serif text-base md:text-lg text-white group-hover:text-[#f5d6d0] transition-colors">{item}</span>
                    <div className="w-8 h-[1px] bg-white/30 mt-3 group-hover:w-12 transition-all" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ===== YOUTUBE ===== */}
      <section id="on-camera" className="relative bg-[#7a4044] px-6 lg:px-12 pt-4 pb-20">
        <div className="max-w-6xl mx-auto">
          <p className="font-bd-script text-3xl md:text-4xl text-white ml-56 md:ml-80" style={{ transform: "rotate(-10deg) translateY(-24px)" }}>
            On Camera
          </p>
          <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl leading-[1.3] tracking-[-0.02em] text-center mt-6">
            <span className="text-[#e8dcc4]">Sometimes ideas</span>
            <br />
            <span className="text-[#e8dcc4] italic font-bold uppercase">need a camera.</span>
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <a href="https://youtu.be/OKlBjVdXD5Q" target="_blank" rel="noopener noreferrer" className="block rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <div className="relative aspect-video bg-[#2D211D]">
                <img src="https://img.youtube.com/vi/OKlBjVdXD5Q/maxresdefault.jpg" alt="Video" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              </div>
            </a>
            <a href="https://youtu.be/1GlZGFiCmsI" target="_blank" rel="noopener noreferrer" className="block rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <div className="relative aspect-video bg-[#2D211D]">
                <img src="https://img.youtube.com/vi/1GlZGFiCmsI/maxresdefault.jpg" alt="Feeling Stuck" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              </div>
            </a>
            <a href="https://youtu.be/Q4qSZerXtg4" target="_blank" rel="noopener noreferrer" className="block rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <div className="relative aspect-video bg-[#2D211D]">
                <img src="https://img.youtube.com/vi/Q4qSZerXtg4/maxresdefault.jpg" alt="Morning Routine" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              </div>
            </a>
          </div>
          <div className="text-center mt-10">
            <a
              href="https://www.youtube.com/@sangeetabalaram"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-white/30 px-8 py-3 rounded-full text-xs uppercase tracking-[0.2em] text-white/60 hover:border-white/70 hover:text-white transition-colors"
            >
              View all videos →
            </a>
          </div>
        </div>
      </section>

      {/* ===== GUESTBOOK ===== */}
      <section id="guestbook" className="relative bg-[#fbfcef] px-6 lg:px-12 py-8">
        <div className="max-w-6xl mx-auto">
          <p className="font-bd-script text-3xl md:text-4xl text-[#691f2e] ml-48 md:ml-72" style={{ transform: "rotate(-10deg) translateY(-24px)" }}>
            Guest Book
          </p>
          <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl leading-[1.3] tracking-[-0.02em] text-center mt-6">
            <span className="text-[#691f2e] italic font-bold uppercase">Leave a trace.</span>
            <br />
            <span className="text-[#2D211D]">Say hello.</span>
          </h2>
          <div className="mt-6">
            <GuestBook />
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
            <a href="#home" className="hover:text-white/80 transition">Home</a>
            <a href="#brain-babies" className="hover:text-white/80 transition">Brain Babies</a>
            <a href="#ghost-writing" className="hover:text-white/80 transition">Ghost Writing</a>
            <a href="#secret-goals" className="hover:text-white/80 transition">Secret Goals</a>
            <a href="#archives" className="hover:text-white/80 transition">Archives</a>
            <a href="#on-camera" className="hover:text-white/80 transition">On Camera</a>
            <a href="#guestbook" className="hover:text-white/80 transition">Guest Book</a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 w-screen overflow-hidden">
          <p className="font-serif text-[clamp(3rem,21vw,21rem)] text-white/15 leading-[0.85] select-none whitespace-nowrap -ml-1">
            SANGEETA
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 lg:px-12 mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs uppercase tracking-[0.2em] text-white font-[550]">
          <a href="#" className="hover:text-white/60 transition">Privacy</a>
          <span className="text-white/10">/</span>
          <a href="#" className="hover:text-white/60 transition">Terms of Use</a>
          <span className="text-white/10">/</span>
          <span>&copy; 2026 Sangeeta Balaram</span>
          <span className="text-white/10">/</span>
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
