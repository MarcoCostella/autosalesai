import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

const salesFeatures = ["24/7 lead handling", "Vehicle recommendations", "Buyer qualification", "Appointment booking", "Automated follow-up"];
const marketFeatures = ["BCA & Manheim analysis", "Market valuation", "Liquidity & stock-turn analysis", "Target & maximum bid", "Preparation & risk assessment"];
const plans = [
  { name: "AI Sales Assistant", icon: "AI", tagline: "More enquiries. More sales.", description: "Convert more enquiries into qualified buyers, appointments and sales with intelligent 24/7 automation.", image: "/images/how-it-works/how-it-works-hero.JPG", note: "Configured around your requirements and dealership operation.", kind: "sales" },
  { name: "Market Intelligence", icon: "MI", tagline: "Better data. Smarter decisions.", description: "Make stronger acquisition decisions using auction, valuation, liquidity, preparation and market intelligence.", image: "/images/how-it-works/feature-vehicle-market-analysis.JPG", note: "Configured around your stock profile and intelligence requirements.", kind: "market" },
  { name: "Complete AutoSalesAI", icon: "AI + MI", tagline: "Buy smarter. Sell smarter.", description: "Bring both products together: intelligent enquiry handling and a clearer buying picture, from stock assessment to the next sales conversation.", image: "/images/home/home-hero-car.png", note: "Both products, configured around your dealership and agreed scope.", kind: "complete" },
];

function FeatureList({ market = false, compact = false }: { market?: boolean; compact?: boolean }) {
  return <ul className="space-y-2.5">{(market ? marketFeatures : salesFeatures).map(feature => <li key={feature} className={`flex items-start gap-2 leading-5 text-white/90 ${compact ? "text-[11px]" : "text-[13px]"}`}><Check aria-hidden="true" size={15} className={`mt-0.5 shrink-0 ${market ? "text-[#00BDF2]" : "text-[#F5B800]"}`} /><span>{feature}</span></li>)}</ul>;
}

export default function PricingPlans() {
  return <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">{plans.map(plan => {
    const market = plan.kind === "market", complete = plan.kind === "complete";
    return <article key={plan.kind} className={`relative flex min-w-0 flex-col overflow-hidden rounded-[18px] border shadow-[0_18px_55px_rgba(0,0,0,0.4)] ${complete ? "border-white/30 bg-[#0b1012]" : market ? "border-[#00BDF2]/45 bg-[#031016]" : "border-[#F5B800]/45 bg-[#100d05]"}`}>
      {complete && <div aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-[#F5B800] via-[#F5B800] to-[#00BDF2]" />}
      <div className="relative h-[165px] overflow-hidden"><Image src={plan.image} alt="" fill sizes="(min-width:1024px) 33vw,100vw" className="object-cover" /><div aria-hidden="true" className={`absolute inset-0 bg-gradient-to-t ${complete ? "from-[#0b1012]" : market ? "from-[#031016]" : "from-[#100d05]"} via-black/20 to-transparent`} />{complete && <span className="absolute right-4 top-4 rounded-full border border-white/25 bg-black/80 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.15em] text-white">Complete platform</span>}</div>
      <div className="flex flex-1 flex-col px-6 pb-7 xl:px-7"><div className="relative z-10 -mt-5 flex min-w-0 items-center gap-3"><div className={`flex h-14 shrink-0 items-center justify-center rounded-xl border bg-black/75 font-black ${complete ? "w-[84px] gap-1.5 border-white/35 text-[14px]" : market ? "w-14 border-[#00BDF2] text-[17px] text-[#00BDF2]" : "w-14 border-[#F5B800] text-[17px] text-[#F5B800]"}`}>{complete ? <><span className="text-[#F5B800]">AI</span><span className="text-white/70">+</span><span className="text-[#00BDF2]">MI</span></> : plan.icon}</div><div className="min-w-0"><h3 className="text-[21px] font-bold leading-tight tracking-[-0.03em] text-white xl:text-[23px]">{plan.name}</h3><p className={`mt-2 text-[9px] font-bold uppercase leading-4 tracking-[0.13em] ${complete ? "text-white/75" : market ? "text-[#00BDF2]" : "text-[#F5B800]"}`}>{plan.tagline}</p></div></div>
        <p className="mt-5 text-[13px] leading-6 text-white/70">{plan.description}</p><div className="my-5 h-px bg-white/15" />
        {complete ? <div className="grid gap-5 sm:grid-cols-2"><section aria-label="Included AI Sales Assistant features"><h4 className="mb-3 text-xs font-bold text-[#F5B800]">AI Sales Assistant</h4><FeatureList compact /></section><section aria-label="Included Market Intelligence features" className="border-t border-white/10 pt-5 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0"><h4 className="mb-3 text-xs font-bold text-[#00BDF2]">Market Intelligence</h4><FeatureList market compact /></section></div> : <FeatureList market={market} />}
        <div className="mt-auto pt-7"><p className="text-[16px] font-bold text-white">Pricing tailored to your dealership</p><p className="mt-1 text-[11px] leading-5 text-white/55">{plan.note}</p><Link href="/book-demo" className={`mt-5 flex min-h-[50px] items-center justify-center gap-3 rounded-[9px] border px-3 py-3 text-[11px] font-bold uppercase tracking-[0.15em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${complete ? "border-white/30 bg-white/5 text-white hover:bg-white/10 focus-visible:outline-white" : market ? "border-[#00BDF2] text-[#00BDF2] hover:bg-[#00BDF2]/10 focus-visible:outline-[#00BDF2]" : "border-[#F5B800] text-[#F5B800] hover:bg-[#F5B800]/10 focus-visible:outline-[#F5B800]"}`}>Discuss pricing<span aria-hidden="true">&rarr;</span></Link></div>
      </div>
    </article>;
  })}</div>;
}
