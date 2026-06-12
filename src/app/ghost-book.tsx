"use client";

import { useState } from "react";

interface Spread {
  left: React.ReactNode;
  right: string;
}

// Minimal placeholder sketches — replace these with your own images
const spreads: Spread[] = [
  {
    left: (
      <img src="/sketch-1.png" alt="Voice notes sketch" className="absolute inset-0 w-full h-full object-cover" />
    ),
    right: "Not every story arrives ready to be told. Some arrive as voice notes, recorded at 2am.",
  },
  {
    left: (
      <img src="/sketch-2.png" alt="Memory fragments sketch" className="absolute inset-0 w-full h-full object-cover" />
    ),
    right: "Some arrive as unfinished memories. Fragments that don't yet have a shape.",
  },
  {
    left: (
      <img src="/sketch-3.png" alt="Late arrival sketch" className="absolute inset-0 w-full h-full object-cover" />
    ),
    right: "Some arrive twenty years too late. But they arrive anyway.",
  },
  {
    left: (
      <img src="/sketch-4.png" alt="Writing desk sketch" className="absolute inset-0 w-full h-full object-cover" />
    ),
    right: "The best stories refuse to stay unwritten. We just provide the hands.",
  },
];

export default function GhostBook() {
  const [open, setOpen] = useState(false);
  const [spread, setSpread] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [reversing, setReversing] = useState(false);

  const total = spreads.length;

  const openBook = () => setOpen(true);

  const nextPage = () => {
    if (flipping || spread >= total - 1) return;
    setReversing(false);
    setFlipping(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setSpread((s) => s + 1);
        setFlipping(false);
      });
    });
  };

  const prevPage = () => {
    if (flipping || spread <= 0) return;
    setReversing(true);
    setFlipping(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setSpread((s) => s - 1);
        setFlipping(false);
      });
    });
  };

  if (!open) {
    return (
      <div
        className="relative w-full max-w-xs md:max-w-sm mx-auto cursor-pointer group perspective-[1600px]"
        onClick={openBook}
      >
        <div
          className="relative bg-[#6b2d3e] rounded-r-sm shadow-xl transition-all duration-300 group-hover:translate-y-[-3px] group-hover:shadow-2xl"
          style={{
            clipPath: "polygon(0% 0%, 96% 0%, 100% 3%, 100% 97%, 96% 100%, 0% 100%)",
          }}
        >
          <div className="absolute left-0 top-0 bottom-0 w-5 bg-[#4e101c] rounded-l-sm" />
          <div className="absolute right-0 top-2 bottom-2 w-3 bg-[#f5f0e8] rounded-r-sm shadow-inner" />
          <div className="absolute right-1 top-4 bottom-4 w-1.5 bg-[#d4c8b8]" />

          <div className="py-16 md:py-20 px-12 md:px-16 text-center relative">
            <p className="text-[0.5rem] uppercase tracking-[0.35em] text-[#e8dcc4] font-[550] mb-6">
              Ghost Writing
            </p>
            <div className="w-10 h-[1px] bg-[#e8dcc4] mx-auto mb-5" />
            <h3 className="font-serif text-lg md:text-xl lg:text-2xl text-[#fbfcef] leading-relaxed">
              <span className="italic font-bold uppercase">Words wearing</span>
              <br />
              <span className="italic font-bold">someone else&apos;s</span>
              <br />
              <span className="text-[#C73B2B] not-italic font-bold">name.</span>
            </h3>
            <div className="w-10 h-[1px] bg-[#e8dcc4] mx-auto mt-6" />
            <p className="text-[0.5rem] uppercase tracking-[0.25em] text-[#e8dcc4]/60 font-[550] mt-6 group-hover:text-[#e8dcc4] transition-colors">
              Click to open →
            </p>
          </div>
        </div>
        <div className="absolute -bottom-2 left-4 right-6 h-4 bg-black/10 blur-md -z-10" />
        <div className="absolute -bottom-3 right-12 w-4 h-8 bg-[#C73B2B] rounded-b-sm" />
      </div>
    );
  }

  const s = spreads[spread];
  const canNext = spread < total - 1;
  const canPrev = spread > 0;
  const flipAngle = reversing ? "rotateY(0deg)" : "rotateY(-180deg)";
  const isAnimating = flipping && !reversing;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="relative perspective-[1600px]">
        <div
          className="relative bg-[#e8dcc4] rounded-sm shadow-2xl overflow-hidden"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          }}
        >
          {/* Spine */}
          <div className="absolute left-1/2 top-0 bottom-0 w-7 -translate-x-1/2 bg-[#d4c8b8] z-10 shadow-inner">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-[#c4b8a8]" />
          </div>

          {/* Crease shadow */}
          <div className="absolute left-1/2 top-0 bottom-0 w-16 -translate-x-1/2 bg-gradient-to-r from-black/8 via-transparent to-black/8 z-[9]" />

          {/* Two-page spread */}
          <div className="flex min-h-[400px] md:min-h-[460px]">
            {/* Left page */}
            <div
              className="w-1/2 bg-[#fbfcef] relative cursor-pointer overflow-hidden"
              onClick={canPrev ? prevPage : undefined}
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E"), linear-gradient(135deg, rgba(139,122,103,0.04) 0%, transparent 30%, transparent 70%, rgba(139,122,103,0.04) 100%)`,
              }}
            >
              <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: "inset 0 0 30px rgba(139,122,103,0.06)" }} />
              <div className="absolute bottom-0 right-0 w-0 h-0 border-r-[16px] border-b-[16px] border-r-transparent border-b-[#d4c8b8] z-10" />
              {s.left}
            </div>

            {/* Right page — flips */}
            <div
              className="w-1/2 bg-[#fbfcef] relative overflow-hidden cursor-pointer select-none"
              onClick={canNext ? nextPage : undefined}
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E"), linear-gradient(225deg, rgba(139,122,103,0.04) 0%, transparent 30%, transparent 70%, rgba(139,122,103,0.04) 100%)`,
              }}
            >
              {/* Flipping page layer */}
              <div
                className={`absolute inset-0 z-20 ${flipping && !reversing ? "" : "pointer-events-none"}`}
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  transition: flipping ? "transform 0.55s cubic-bezier(0.22, 0.61, 0.36, 1)" : "none",
                  transform: flipping ? flipAngle : "rotateY(0deg)",
                  backfaceVisibility: "hidden",
                }}
              >
                {/* Lifting shadow during flip */}
                {flipping && !reversing && (
                  <div
                    className="absolute inset-y-0 right-0 z-10 w-1/2"
                    style={{
                      background: "linear-gradient(to left, rgba(0,0,0,0.15), transparent 80%)",
                      transform: "rotateY(180deg)",
                      backfaceVisibility: "hidden",
                    }}
                  />
                )}

                {/* Front */}
                <div className="absolute inset-0 bg-[#fbfcef] flex flex-col items-center justify-center p-6 md:p-8"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E")`,
                  }}
                >
                  <p className="font-chalkboard text-xl md:text-2xl lg:text-3xl text-[#2D211D] leading-relaxed text-center max-w-xs">
                    &ldquo;{s.right}&rdquo;
                  </p>
                  <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[0.45rem] uppercase tracking-[0.25em] text-[#C73B2B] font-[550]">
                    {spread + 1} / {total}
                  </p>
                </div>

                {/* Back — mirrored sketch */}
                {flipping && !reversing && canNext && (
                  <div
                    className="absolute inset-0 bg-[#fbfcef] overflow-hidden"
                    style={{
                      transform: "rotateY(180deg)",
                      backfaceVisibility: "hidden",
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E"), linear-gradient(225deg, rgba(139,122,103,0.04) 0%, transparent 30%, transparent 70%, rgba(139,122,103,0.04) 100%)`,
                    }}
                  >
                    {spread === 0 ? (
                      <img src="/sketch-1.png" alt="" className="absolute inset-0 w-full h-full object-cover" style={{ transform: "scaleX(-1)" }} />
                    ) : null}
                    <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[0.5rem] uppercase tracking-[0.25em] text-[#C73B2B] font-[550] opacity-60 z-10">
                      {spread + 2} / {total}
                    </p>
                  </div>
                )}
              </div>

              {/* Static content */}
              {(!flipping || reversing) && (
                <div className="flex flex-col items-center justify-center h-full p-6 md:p-8"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E")`,
                  }}
                >
                  <p className="font-chalkboard text-xl md:text-2xl lg:text-3xl text-[#2D211D] leading-relaxed text-center max-w-xs">
                    &ldquo;{s.right}&rdquo;
                  </p>
                  <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[0.45rem] uppercase tracking-[0.25em] text-[#C73B2B] font-[550]">
                    {spread + 1} / {total}
                  </p>
                </div>
              )}

              {canNext && !flipping && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#c4b8a8] text-xs select-none">▶</div>
              )}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-4">
          <button
            onClick={prevPage}
            disabled={!canPrev}
            className={`text-xs uppercase tracking-[0.2em] font-[550] transition-colors ${
              canPrev ? "text-[#C73B2B] hover:text-[#a02f22]" : "text-[#c4b8a8] cursor-default"
            }`}
          >
            ← Previous
          </button>
          <button
            onClick={() => setOpen(false)}
            className="text-xs uppercase tracking-[0.2em] text-[#6E2525]/40 hover:text-[#6E2525]/70 transition-colors"
          >
            Close Book
          </button>
          <button
            onClick={nextPage}
            disabled={!canNext}
            className={`text-xs uppercase tracking-[0.2em] font-[550] transition-colors ${
              canNext ? "text-[#C73B2B] hover:text-[#a02f22]" : "text-[#c4b8a8] cursor-default"
            }`}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
