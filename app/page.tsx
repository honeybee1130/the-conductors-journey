"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";

// ─── Counter Animation ───
function AnimatedCounter({ target, suffix = "", prefix = "", duration = 2 }: { target: number; suffix?: string; prefix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = target;
    const stepTime = Math.max(duration * 1000 / end, 16);
    const increment = Math.max(1, Math.floor(end / (duration * 60)));
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

// ─── Movement Section ───
function Movement({
  number,
  title,
  story,
  stats,
  image,
  reverse = false,
}: {
  number: string;
  title: string;
  story: string[];
  stats: { label: string; value: number; prefix?: string; suffix?: string }[];
  image: string;
  reverse?: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section
      ref={ref}
      className="min-h-screen flex items-center justify-center relative overflow-hidden py-20 px-6 md:px-12"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s]"
          style={{
            backgroundImage: `url(${image})`,
            transform: inView ? "scale(1.05)" : "scale(1.15)",
            opacity: inView ? 0.15 : 0,
            transition: "opacity 1.5s ease, transform 3s ease",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
      </div>

      <div className={`max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center relative z-10 ${reverse ? "direction-rtl" : ""}`}>
        {/* Text side */}
        <motion.div
          className={`${reverse ? "md:order-2" : ""}`}
          initial={{ opacity: 0, x: reverse ? 60 : -60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Movement number */}
          <motion.div
            className="text-[clamp(4rem,10vw,8rem)] font-serif font-bold leading-none text-transparent"
            style={{
              WebkitTextStroke: "1px rgba(212, 168, 83, 0.3)",
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {number}
          </motion.div>

          {/* Title */}
          <motion.h2
            className="text-3xl md:text-5xl font-serif font-bold mt-2 mb-6"
            style={{ color: "#d4a853" }}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {title}
          </motion.h2>

          {/* Story */}
          <div className="space-y-4">
            {story.map((line, i) => (
              <motion.p
                key={i}
                className="text-base md:text-lg text-neutral-300 leading-relaxed"
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              >
                {line}
              </motion.p>
            ))}
          </div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 gap-6 mt-10"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {stats.map((stat, i) => (
              <div key={i} className="border-l-2 border-[#d4a853]/30 pl-4">
                <div className="text-2xl md:text-3xl font-bold text-white">
                  <AnimatedCounter target={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-neutral-500 mt-1 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Visual side */}
        <motion.div
          className={`${reverse ? "md:order-1" : ""} relative`}
          initial={{ opacity: 0, x: reverse ? -60 : 60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="aspect-[4/5] rounded-sm overflow-hidden relative">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${image})`,
                transform: inView ? "scale(1)" : "scale(1.1)",
                transition: "transform 2s ease",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
            <div className="absolute inset-0 border border-[#d4a853]/10" />
          </div>
          {/* Decorative line */}
          <motion.div
            className="absolute -bottom-4 -right-4 w-24 h-24 border-b border-r border-[#d4a853]/20"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          />
        </motion.div>
      </div>
    </section>
  );
}

// ─── Horizontal Rule ───
function GoldDivider() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="flex justify-center py-4">
      <motion.div
        className="h-px bg-gradient-to-r from-transparent via-[#d4a853]/40 to-transparent"
        initial={{ width: 0 }}
        animate={inView ? { width: "60%" } : {}}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
    </div>
  );
}

// ─── Main Page ───
export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.12], [0, -80]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const movements = [
    {
      number: "I",
      title: "The Cellist",
      story: [
        "It started in 7th grade with a cello and a feeling that wouldn't let go.",
        "That feeling carried through a master's degree in conducting and arts administration at UMass. It grew into something larger. Three orchestras. Over 200 musicians looking to one podium.",
        "Then a Grammy. Not as a footnote, but as proof that precision and passion can coexist.",
      ],
      stats: [
        { label: "Musicians Directed", value: 200, suffix: "+" },
        { label: "Orchestras", value: 3 },
        { label: "Grammy Awards", value: 1 },
        { label: "Years of Music", value: 15, suffix: "+" },
      ],
      image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=800&q=80",
    },
    {
      number: "II",
      title: "The Champion",
      story: [
        "The same discipline that filled concert halls found a new arena.",
        "Teamfight Tactics. Top 10 globally. League of Legends Champion. Pokemon VGC Champion. Three different games, three different metas, one constant: the drive to be the best in every room.",
        "Competition isn't a hobby. It's a language.",
      ],
      stats: [
        { label: "TFT Global Rank", value: 10, prefix: "Top " },
        { label: "Championship Titles", value: 3 },
        { label: "Games Mastered", value: 3 },
        { label: "Hours Competed", value: 5000, suffix: "+" },
      ],
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
    },
    {
      number: "III",
      title: "The Builder",
      story: [
        "CMO at Asteria Labs. The brief was growth. The result was an engine.",
        "Three million in annual recurring revenue built from strategy, not luck. Over ten million in client revenue generated through systems designed to compound.",
        "Building isn't about the first dollar. It's about the thousandth.",
      ],
      stats: [
        { label: "Annual Revenue", value: 3, prefix: "$", suffix: "M+" },
        { label: "Client Revenue", value: 10, prefix: "$", suffix: "M+" },
        { label: "ARR Growth", value: 300, suffix: "%" },
        { label: "Campaigns Launched", value: 50, suffix: "+" },
      ],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    },
    {
      number: "IV",
      title: "The Architect",
      story: [
        "Co-Founder at Other Games. Director of Chaos at Ape Church. These aren't job titles. They're mission statements.",
        "Otherside metaverse events that reached over 15 million impressions. Communities built from the ground up in spaces that didn't exist two years ago.",
        "The future isn't built by waiting for it.",
      ],
      stats: [
        { label: "Impressions", value: 15, suffix: "M+" },
        { label: "Metaverse Events", value: 20, suffix: "+" },
        { label: "Community Members", value: 50, suffix: "K+" },
        { label: "Ventures Co-Founded", value: 2 },
      ],
      image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&q=80",
    },
  ];

  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      {/* ─── HERO ─── */}
      <motion.section
        ref={heroRef}
        className="h-screen flex flex-col items-center justify-center relative overflow-hidden"
        style={{ opacity: heroOpacity, y: heroY }}
      >
        {/* Subtle radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,168,83,0.04)_0%,_transparent_70%)]" />

        <AnimatePresence>
          {loaded && (
            <>
              {/* Top decorative line */}
              <motion.div
                className="absolute top-[15%] left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-[#d4a853]/30 to-transparent"
                initial={{ height: 0 }}
                animate={{ height: 80 }}
                transition={{ duration: 1.2, delay: 0.2 }}
              />

              <motion.h1
                className="text-[clamp(3rem,12vw,10rem)] font-serif font-bold tracking-tight text-center leading-[0.9] relative z-10"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="text-white">HONEY</span>{" "}
                <span style={{ color: "#d4a853" }}>B.</span>
              </motion.h1>

              <motion.p
                className="text-lg md:text-xl tracking-[0.3em] uppercase text-neutral-400 mt-6 font-light"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                The Conductor&apos;s Journey
              </motion.p>

              {/* Gold line under subtitle */}
              <motion.div
                className="h-px bg-[#d4a853]/40 mt-6"
                initial={{ width: 0 }}
                animate={{ width: 120 }}
                transition={{ duration: 1, delay: 1 }}
              />

              {/* Scroll indicator */}
              <motion.div
                className="absolute bottom-12 flex flex-col items-center gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                <span className="text-xs tracking-[0.25em] uppercase text-neutral-500">Scroll</span>
                <motion.div
                  className="w-px h-8 bg-[#d4a853]/40"
                  animate={{ scaleY: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.section>

      {/* ─── MOVEMENTS ─── */}
      {movements.map((m, i) => (
        <div key={m.number}>
          <GoldDivider />
          <Movement {...m} reverse={i % 2 === 1} />
        </div>
      ))}

      <GoldDivider />

      {/* ─── JOURNEY CONTINUES ─── */}
      <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-24 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,168,83,0.03)_0%,_transparent_60%)]" />
        <JourneyContinues />
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-600">
          <span className="font-serif" style={{ color: "rgba(212,168,83,0.4)" }}>HONEY B.</span>
          <span>The journey is the destination.</span>
        </div>
      </footer>
    </main>
  );
}

function JourneyContinues() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <div ref={ref} className="text-center relative z-10">
      <motion.h2
        className="text-4xl md:text-6xl font-serif font-bold mb-6"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        The Journey{" "}
        <span style={{ color: "#d4a853" }}>Continues</span>
      </motion.h2>

      <motion.p
        className="text-neutral-400 text-lg max-w-md mx-auto mb-12"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Every movement builds on the last.
        <br />
        The next one is being written now.
      </motion.p>

      <motion.div
        className="flex gap-6 justify-center"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <a
          href="https://twitter.com/honeybd"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-3 border border-[#d4a853]/30 text-[#d4a853] text-sm tracking-widest uppercase hover:bg-[#d4a853]/10 transition-all duration-300"
        >
          @honeybd
        </a>
        <a
          href="https://twitter.com/OtherGamesXYZ"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-3 border border-white/10 text-neutral-400 text-sm tracking-widest uppercase hover:border-[#d4a853]/30 hover:text-[#d4a853] transition-all duration-300"
        >
          Other Games
        </a>
      </motion.div>
    </div>
  );
}
