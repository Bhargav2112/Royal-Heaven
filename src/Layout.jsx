import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { ArrowUp, Calendar, Crown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Layout({ children }) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [location.pathname]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 520);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isLoading) return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-[#0b1c2d]">
      <motion.div initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <motion.div animate={reduceMotion ? {} : { rotateY: [0, 180, 360] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}><Crown className="mx-auto h-12 w-12 text-[#d4af37]"/></motion.div>
        <p className="mt-5 font-serif text-2xl tracking-[.2em] text-white">ROYAL <span className="text-[#d4af37]">HAVEN</span></p>
        <div className="mx-auto mt-5 h-px w-28 overflow-hidden bg-white/15"><motion.div className="h-full bg-[#d4af37]" initial={{ x: "-100%" }} animate={{ x: "0%" }} transition={{ duration: .7 }}/></div>
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f9f6f1]">
      <Navbar/>
      <AnimatePresence mode="wait">
        <motion.main key={location.pathname} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? {} : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : .32, ease: "easeOut" }}>
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer/>
      <Link to="/contact" className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(1rem,env(safe-area-inset-left))] sm:left-7 z-40 inline-flex min-h-11 items-center gap-2.5 px-4 sm:px-5 py-3.5 bg-[#d4af37] text-[#0b1c2d] text-[10px] sm:text-[11px] font-semibold tracking-[.13em] uppercase shadow-[0_12px_35px_rgba(11,28,45,.25)] hover:bg-[#ead28b] transition-colors">
        <Calendar size={16} aria-hidden="true"/> <span className="hidden sm:inline">Arrange a private visit</span><span className="sm:hidden">Private visit</span>
      </Link>
      <AnimatePresence>{showScrollTop && <motion.button type="button" aria-label="Scroll to top" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })} className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:right-7 z-40 min-h-11 min-w-11 grid place-items-center border border-white/15 bg-[#0b1c2d] text-[#d4af37] shadow-lg hover:bg-[#17324a] transition-colors"><ArrowUp size={18}/></motion.button>}</AnimatePresence>
    </div>
  );
}
