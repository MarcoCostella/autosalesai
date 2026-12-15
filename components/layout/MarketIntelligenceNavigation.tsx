"use client";
import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MarketIntelligenceNavigation({ mobile = false, onNavigate }: { mobile?: boolean; onNavigate?: () => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    function dismiss(event: PointerEvent) { if (!root.current?.contains(event.target as Node)) setOpen(false); }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  function navigate() { setOpen(false); onNavigate?.(); }
  const panelId = useId();
  return <div ref={root} className={mobile ? "relative border border-white/10" : "relative"} onKeyDown={event=>{
    if(event.key==="Escape"){setOpen(false);root.current?.querySelector("button")?.focus();}
  }}>
    <div className="flex items-center">
      <Link href="/market-intelligence" onClick={navigate} aria-current={pathname==="/market-intelligence" ? "page" : undefined} className={"inline-flex min-h-11 items-center whitespace-nowrap font-bold uppercase text-[#00BDF2] hover:text-[#00BDF2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00BDF2] "+(mobile ? "flex-1 px-4 text-[11px] tracking-[0.14em]" : "text-[11px] tracking-[0.10em] min-[1400px]:text-[12px]")}>Market Intelligence</Link>
      <button type="button" aria-label="Market Intelligence submenu" aria-expanded={open} aria-controls={panelId} onClick={()=>setOpen(value=>!value)} className="flex min-h-11 min-w-8 items-center justify-center rounded text-[#00BDF2] hover:bg-[#00BDF2]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00BDF2]"><svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className={"h-3.5 w-3.5 "+(open ? "rotate-180" : "")}><path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
    </div>
    {open && <nav id={panelId} aria-label="Market Intelligence sections" className={mobile ? "border-t border-[#00BDF2]/20 bg-[#10171b] p-2" : "absolute left-0 top-full z-50 mt-1 w-64 rounded-xl border border-[#00BDF2]/30 bg-[#10171b] p-2 shadow-2xl"}>
      {[['Buying Example','/market-intelligence/buying-example'],['Product Tour','/market-intelligence/product-tour'],['FAQs','/market-intelligence/faqs']].map(([label,href])=><Link key={href} href={href} onClick={navigate} className="block rounded-lg px-4 py-3 text-xs font-semibold text-white hover:bg-white/10 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">{label}</Link>)}

    </nav>}
  </div>;
}
