import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Crown, Sparkles } from "lucide-react";

const reveal = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } };

export default function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="relative min-h-[780px] h-[100svh] max-h-[1100px] flex items-center overflow-hidden bg-[#081522]">
      <motion.div className="absolute inset-0" initial={{ scale: reduceMotion ? 1 : 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: "easeOut" }}>
        <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=2400&q=90" alt="Architectural luxury estate surrounded by landscaped grounds" fetchPriority="high" className="w-full h-full object-cover object-center"/>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#071522]/95 via-[#071522]/72 to-[#071522]/15"/>
      <div className="absolute inset-0 bg-gradient-to-t from-[#071522]/75 via-transparent to-[#071522]/25"/>
      <div className="absolute -right-24 top-1/4 w-[32rem] h-[32rem] rounded-full border border-[#d4af37]/15"/>
      <div className="absolute -right-8 top-[29%] w-[24rem] h-[24rem] rounded-full border border-[#d4af37]/10"/>
      <div className="absolute top-1/2 right-[16%] w-72 h-72 bg-[#d4af37]/10 blur-[100px] rounded-full"/>
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-24 sm:pt-28">
        <motion.div initial="hidden" animate="visible" transition={{ staggerChildren: .13, delayChildren: .2 }} className="max-w-4xl">
          <motion.div variants={reveal} transition={{ duration: .7 }} className="inline-flex items-center gap-3 mb-8 text-[#e3c477]">
            <Crown size={17}/><span className="text-[10px] sm:text-xs uppercase tracking-[.34em]">The art of exceptional living</span><span className="w-12 h-px bg-[#d4af37]/70"/>
          </motion.div>
          <motion.h1 variants={reveal} transition={{ duration: .8 }} className="font-serif text-white text-[clamp(3.5rem,8vw,7.5rem)] leading-[.98] tracking-[-.045em]">
            A home beyond<br/><span className="italic font-normal text-[#e0bd65]">the ordinary.</span>
          </motion.h1>
          <motion.p variants={reveal} transition={{ duration: .7 }} className="mt-8 max-w-xl text-base sm:text-lg text-white/70 leading-8">
            Discover remarkable residences, considered details and places that feel unmistakably yours. Your next chapter begins here.
          </motion.p>
          <motion.div variants={reveal} transition={{ duration: .7 }} className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link to="/properties" className="group inline-flex items-center justify-center gap-5 px-7 py-4 bg-[#d4af37] text-[#0b1c2d] text-xs font-semibold tracking-[.16em] uppercase hover:bg-[#ead28b] transition-colors">
              Explore residences <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/>
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center px-7 py-4 border border-white/35 text-white text-xs tracking-[.16em] uppercase hover:border-[#d4af37] hover:text-[#e0bd65] transition-colors">Speak with an advisor</Link>
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: .8 }} className="absolute bottom-12 left-6 right-6 max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
          <div className="flex items-center gap-4"><span className="w-10 h-px bg-[#d4af37]"/><span className="text-white/55 text-[10px] tracking-[.24em] uppercase">Curated homes. Extraordinary stories.</span></div>
          <div className="flex gap-8 sm:gap-12">
            {[["01","Distinctive homes"],["02","Personal guidance"],["03","Lasting value"]].map(([n,label]) => <div key={n}><span className="block font-serif text-2xl text-[#d4af37]">{n}</span><span className="text-[10px] uppercase tracking-[.14em] text-white/55">{label}</span></div>)}
          </div>
        </motion.div>
      </div>
      <div className="absolute right-6 bottom-1/2 translate-y-1/2 hidden xl:flex items-center gap-3 [writing-mode:vertical-rl] text-[9px] uppercase tracking-[.28em] text-white/40"><Sparkles size={12} className="text-[#d4af37]"/> Discover the extraordinary</div>
    </section>
  );
}
