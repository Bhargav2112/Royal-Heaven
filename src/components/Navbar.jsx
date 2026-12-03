import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Crown, Menu, X, Phone, Mail } from "lucide-react";

const links = ["Home", "Properties", "About", "Services", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <div className="hidden lg:block bg-[#071522] text-white/70 text-xs tracking-wide">
        <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a className="inline-flex items-center gap-2 hover:text-[#e0bd65] transition-colors" href="tel:+1234567890"><Phone size={13} aria-hidden="true"/> +1 (234) 567-890</a>
            <a className="inline-flex items-center gap-2 hover:text-[#e0bd65] transition-colors" href="mailto:info@royalhaven.com"><Mail size={13} aria-hidden="true"/> info@royalhaven.com</a>
          </div>
          <span className="uppercase tracking-[.24em] text-[#d4af37]">A finer way to find home</span>
        </div>
      </div>
      <motion.header initial={reduceMotion ? false : { y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reduceMotion ? 0 : .55 }} className={`fixed left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "top-0 bg-[#0b1c2d]/95 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,.2)] border-b border-white/10" : "top-0 lg:top-9 bg-[#0b1c2d]/35 backdrop-blur-sm"}`}>
        <nav aria-label="Main navigation" className="max-w-7xl mx-auto px-4 sm:px-6 h-[68px] sm:h-[76px] flex items-center justify-between gap-3">
          <Link to="/" aria-label="Royal Haven home" className="flex min-w-0 items-center gap-2 sm:gap-3 group">
            <span className="relative grid shrink-0 place-items-center w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 text-[#e0bd65] group-hover:bg-[#d4af37]/20 transition-colors"><Crown size={22}/></span>
            <span className="min-w-0"><span className="block whitespace-nowrap font-serif text-[17px] min-[380px]:text-xl sm:text-2xl tracking-[.08em] sm:tracking-[.12em] text-white">ROYAL <b className="font-medium text-[#d4af37]">HAVEN</b></span><span className="block text-[8px] sm:text-[9px] text-white/50 tracking-[.24em] sm:tracking-[.34em] uppercase">Luxury Estates</span></span>
          </Link>
          <div className="hidden lg:flex items-center gap-5 xl:gap-8">
            {links.map((name) => {
              const active = name === "Home" ? location.pathname === "/" : location.pathname.startsWith(createPageUrl(name));
              return <Link key={name} to={createPageUrl(name)} aria-current={active ? "page" : undefined} className={`relative py-2 text-[13px] tracking-wide transition-colors ${active ? "text-[#e0bd65]" : "text-white/75 hover:text-white"}`}><span>{name}</span>{active && <motion.span layoutId="nav-active" className="absolute bottom-0 left-0 right-0 h-px bg-[#d4af37]"/>}</Link>;
            })}
            <Link to="/contact" className="ml-1 min-h-11 inline-flex items-center px-5 xl:px-6 py-3 border border-[#d4af37] text-[#e0bd65] text-xs uppercase tracking-[.16em] hover:bg-[#d4af37] hover:text-[#0b1c2d] transition-all duration-300">Arrange a Visit</Link>
          </div>
          <button type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(v => !v)} className="lg:hidden inline-grid min-h-11 min-w-11 shrink-0 place-items-center text-white border border-white/20 rounded-full hover:bg-white/10 focus-visible:outline-[#d4af37]">{open ? <X aria-hidden="true"/> : <Menu aria-hidden="true"/>}</button>
        </nav>
        <AnimatePresence initial={false}>
          {open && <motion.div id="mobile-navigation" initial={reduceMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={reduceMotion ? {} : { opacity: 0, height: 0 }} className="lg:hidden overflow-hidden bg-[#0b1c2d] border-t border-white/10 shadow-2xl"><div className="max-h-[calc(100dvh-68px)] overflow-y-auto px-4 sm:px-6 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-1">{links.map(name => {
            const active = name === "Home" ? location.pathname === "/" : location.pathname.startsWith(createPageUrl(name));
            return <Link key={name} to={createPageUrl(name)} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={`flex min-h-12 items-center justify-between px-3 text-sm border-b border-white/5 transition-colors ${active ? "text-[#d4af37]" : "text-white/85 hover:text-[#d4af37]"}`}>{name}{active && <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]"/>}</Link>;
          })}<Link to="/contact" onClick={() => setOpen(false)} className="mt-4 flex min-h-12 items-center justify-center bg-[#d4af37] px-4 py-3 text-[#0b1c2d] uppercase text-xs tracking-widest font-semibold">Arrange a Visit</Link></div></motion.div>}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
