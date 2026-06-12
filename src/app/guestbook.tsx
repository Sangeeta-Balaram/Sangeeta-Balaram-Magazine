"use client";

import { useEffect, useMemo, useState } from "react";

const API_URL = "/api/guestbook";

interface Comment {
  name: string;
  message: string;
  timestamp: string;
}

const colors = [
  "text-[#2D211D]",
  "text-[#691f2e]",
  "text-[#7a4044]",
  "text-[#6b2d3e]",
  "text-[#4e101c]",
];

const rotations = [-4, -2, 0, 2, 4, 3, -3, -1, 1, 5, -5];

// Positions around the form area (form is ~40-60% horizontally, ~20-70% vertically)
const positions = [
  { top: "0%", left: "2%" },
  { top: "3%", left: "72%" },
  { top: "8%", left: "5%" },
  { top: "15%", left: "78%" },
  { top: "22%", left: "0%" },
  { top: "28%", left: "75%" },
  { top: "35%", left: "3%" },
  { top: "42%", left: "82%" },
  { top: "50%", left: "1%" },
  { top: "55%", left: "70%" },
  { top: "62%", left: "4%" },
  { top: "68%", left: "78%" },
  { top: "75%", left: "0%" },
  { top: "82%", left: "72%" },
  { top: "90%", left: "3%" },
  { top: "95%", left: "80%" },
];

export default function GuestBook() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  useEffect(() => {
    fetch(`${API_URL}?t=${Date.now()}`)
      .then((r) => r.json())
      .then((data) => setComments(data.approved || []))
      .catch(() => {});
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitting(true);
    setStatus("idle");
    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), message: message.trim() }),
      });
      setName("");
      setMessage("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
    setSubmitting(false);
  };

  const cards = useMemo(
    () =>
      comments.map((c, i) => ({
        ...c,
        pos: positions[i % positions.length],
        rotate: rotations[i % rotations.length],
        color: colors[i % colors.length],
        fontSize: 0.65 + (i % 3) * 0.15,
      })),
    [comments],
  );

  return (
    <div className="relative min-h-[260px]">
      {/* Form centered */}
      <form onSubmit={submit} className="max-w-md mx-auto space-y-3 relative z-10 pt-4">
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-white/80 border border-[#691f2e]/10 rounded-lg px-4 py-2.5 text-sm text-[#2D211D] placeholder:text-[#6E2525]/30 focus:outline-none focus:border-[#691f2e]/40"
          required
        />
        <textarea
          placeholder="Leave a thought..."
          rows={2}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full bg-white/80 border border-[#691f2e]/10 rounded-lg px-4 py-2.5 text-sm text-[#2D211D] placeholder:text-[#6E2525]/30 focus:outline-none focus:border-[#691f2e]/40 resize-none"
          required
        />
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="bg-[#691f2e] text-white px-6 py-2 rounded-full text-xs uppercase tracking-[0.2em] font-[550] hover:bg-[#4e101c] transition disabled:opacity-50"
          >
            {submitting ? "Sending..." : "Send"}
          </button>
          {status === "sent" && <p className="text-xs text-[#2D211D]/60 italic">Thanks — your message is awaiting approval.</p>}
          {status === "error" && <p className="text-xs text-[#C73B2B] italic">Something went wrong. Try again?</p>}
        </div>
      </form>

      {/* Floating text around the form */}
      {cards.map((c, i) => (
        <p
          key={i}
          className={`absolute leading-tight pointer-events-none ${c.color}`}
          style={{
            top: c.pos.top,
            left: c.pos.left,
            transform: `rotate(${c.rotate}deg)`,
            fontSize: `${c.fontSize}rem`,
            maxWidth: "180px",
            fontFamily: "'Bradley Hand', 'Chalkboard SE', cursive",
          }}
        >
          &ldquo;{c.message}&rdquo;
        </p>
      ))}
    </div>
  );
}
