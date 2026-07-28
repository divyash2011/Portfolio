"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { heroHighlights } from "@/lib/data";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex h-[100svh] min-h-[640px] w-full items-start overflow-hidden bg-bg-primary pt-28 md:pt-32"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
          type="video/mp4"
        />
      </video>

      {/* subtle dark tint for text readability */}
      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-black/20"
        aria-hidden="true"
      />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10"
      >
        <div className="w-full max-w-2xl lg:max-w-3xl">
          <motion.span
            variants={item}
            className="block text-xs uppercase tracking-[0.25em] text-accent"
          >
            Computer Science Engineering Student
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-5 font-display text-5xl leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[4.75rem]"
          >
            Building Practical Java Applications for Real-World Software Solutions.
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-lg text-base leading-relaxed text-white/75 md:text-lg">
            I enjoy turning everyday problems into structured, scalable software using Java, SQL, and modern
            development practices. As I continue growing as a developer, I&rsquo;m focused on strengthening my
            backend engineering skills while gaining hands-on experience through projects and internships.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white transition-transform hover:-translate-y-0.5 hover:brightness-110"
            >
              View Projects
            </a>
            <a
              href="/resume-placeholder.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white transition-colors hover:border-accent hover:text-accent"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>

          <motion.ul variants={item} className="mt-10 flex flex-wrap gap-3" aria-label="Core focus areas">
            {heroHighlights.map((h) => (
              <li
                key={h}
                className="rounded-full border border-white/25 px-4 py-1.5 text-xs uppercase tracking-[0.1em] text-white/80"
              >
                {h}
              </li>
            ))}
          </motion.ul>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/60"
        aria-hidden="true"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
          <ArrowDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
