import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Crown, Menu, X, Phone, Mail } from "lucide-react";

const links = ["Home", "Properties", "About", "Services", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);


  return (
    <>
      <div className="hidden lg:block bg-[#071522] text-white/70 text-xs tracking-wide">
        <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a className="inline-flex items-center gap-2 hover:text-[#e0bd65] transition-colors" href="tel:+1234567890"><Phone size={13}/> +1 (234) 567-890</a>
            <a className="inline-flex items-center gap-2 hover:text-[#e0bd65] transition-colors" href="mailto:info@royalhaven.com"><Mail size={13}/> info@royalhaven.com</a>
          </div>
          <span className="uppercase tracking-[.24em] text-[#d4af37]">A finer way to find home</span>
        </div>
      </div>
      <motion.header initial={{ y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .55 }} className={`fixed left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "top-0 bg-[#0b1c2d]/95 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,.2)] border-b border-white/10" : "top-0 lg:top-9 bg-[#0b1c2d]/35 backdrop-blur-sm"}`}>
        <nav className="max-w-7xl mx-auto px-5 sm:px-6 h-[76px] flex items-center justify-between">
          <Link to="/" aria-label="Royal Haven home" className="flex items-center gap-3 group">
            <span className="relative grid place-items-center w-11 h-11 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 text-[#e0bd65] group-hover:bg-[#d4af37]/20 transition-colors"><Crown size={23}/></span>
            <span><span className="block font-serif text-xl sm:text-2xl tracking-[.12em] text-white">ROYAL <b className="font-medium text-[#d4af37]">HAVEN</b></span><span className="block text-[9px] text-white/50 tracking-[.34em] uppercase">Luxury Estates</span></span>
          </Link>
          <div className="hidden lg:flex items-center gap-8">
            {links.map((name) => {
              const active = name === "Home" ? location.pathname === "/" : location.pathname.startsWith(createPageUrl(name));
              return <Link key={name} to={createPageUrl(name)} className={`relative py-2 text-[13px] tracking-wide transition-colors ${active ? "text-[#e0bd65]" : "text-white/75 hover:text-white"}`}><span>{name}</span>{active && <motion.span layoutId="nav-active" className="absolute bottom-0 left-0 right-0 h-px bg-[#d4af37]"/>}</Link>;
            })}
            <Link to="/contact" className="ml-2 px-6 py-3 border border-[#d4af37] text-[#e0bd65] text-xs uppercase tracking-[.16em] hover:bg-[#d4af37] hover:text-[#0b1c2d] transition-all duration-300">Arrange a Visit</Link>
          </div>
          <button type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(v => !v)} className="lg:hidden p-2 text-white border border-white/15 rounded-full">{open ? <X/> : <Menu/>}</button>
        </nav>
        <AnimatePresence>
          {open && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden overflow-hidden bg-[#0b1c2d] border-t border-white/10"><div className="px-6 py-5 space-y-1">{links.map(name => <Link key={name} to={createPageUrl(name)} onClick={() => setOpen(false)} className="block py-3 text-white/80 hover:text-[#d4af37] border-b border-white/5">{name}</Link>)}<Link to="/contact" onClick={() => setOpen(false)} className="mt-4 block text-center py-3 bg-[#d4af37] text-[#0b1c2d] uppercase text-xs tracking-widest font-semibold">Arrange a Visit</Link></div></motion.div>}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
