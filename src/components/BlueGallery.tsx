import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { bluePhotos, blueTitle, blueSubtitle } from "../config";
export default function BlueGallery() {
  const [o, setO] = useState<number | null>(null);
  const [bad, setBad] = useState<number[]>([]);
  const n = bluePhotos.length;
  useEffect(() => {
    if (o === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setO(null);
      if (e.key === "ArrowRight") setO((x) => ((x ?? 0) + 1) % n);
      if (e.key === "ArrowLeft") setO((x) => ((x ?? 0) - 1 + n) % n);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [o, n]);
  return (
    <section
      className="relative px-6 py-28"
      style={{ background: "linear-gradient(#120B25,#1a1040 50%,#120B25)" }}
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="font-serif text-4xl sm:text-6xl">{blueTitle}</h2>
        <p className="mt-4 font-hand text-2xl text-blush">{blueSubtitle}</p>
        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
          {bluePhotos.map((p, i) => (
            <button
              key={p.src}
              onClick={() => setO(i)}
              aria-label={`Open photo ${i + 1}`}
              className={`group relative overflow-hidden rounded-2xl ring-1 ring-lav/30 ${i % 3 === 1 ? "sm:mt-10" : ""}`}
              style={{
                aspectRatio: "3/4.4",
                background: "linear-gradient(160deg,#24113F,#1b2a6b)",
              }}
            >
              {bad.includes(i) ? (
                <span className="grid h-full place-items-center p-3 text-xs text-lav/70">
                  Missing: blue-{i + 1}.jpg
                </span>
              ) : (
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  onError={() => setBad((b) => [...b, i])}
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                />
              )}
              {p.caption && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight/90 p-3 text-left font-hand text-xl">
                  {p.caption}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {o !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[70] grid place-items-center bg-midnight/95 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setO(null)}
          >
            <img
              src={bluePhotos[o].src}
              alt={bluePhotos[o].alt}
              className="max-h-[88vh] max-w-full rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              aria-label="Close"
              className="btn absolute right-4 top-4 !p-3"
              onClick={() => setO(null)}
            >
              <X size={18} />
            </button>
            <button
              aria-label="Previous"
              className="btn absolute left-3 !p-3"
              onClick={(e) => {
                e.stopPropagation();
                setO((o - 1 + n) % n);
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              aria-label="Next"
              className="btn absolute right-3 !p-3"
              onClick={(e) => {
                e.stopPropagation();
                setO((o + 1) % n);
              }}
            >
              <ChevronRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
