import Link from "next/link";
import { ArrowRight, BookOpen, Car, CreditCard, History, Inbox, LayoutDashboard, Palette, PlayCircle, Settings2, SlidersHorizontal, Workflow } from "lucide-react";

const areas = [
  {label:"Overview",icon:LayoutDashboard},{label:"Inbox & leads",icon:Inbox},
  {label:"Knowledge",icon:BookOpen},{label:"Sales guidance",icon:SlidersHorizontal},
  {label:"Inventory health",icon:Car},{label:"Widget appearance",icon:Palette},
  {label:"Assistant playground",icon:PlayCircle},{label:"Channels & setup",icon:Workflow},
  {label:"Publishing history",icon:History},{label:"Subscription & billing",icon:CreditCard},
];
const metrics = [
  {label:"Available vehicles",value:"57",detail:"Recorded dealership stock",colour:"border-t-amber-500 bg-amber-50"},
  {label:"Saved conversations",value:"153",detail:"Conversation history in one place",colour:"border-t-sky-500 bg-sky-50"},
  {label:"New leads",value:"1",detail:"Awaiting dealership follow-up",colour:"border-t-yellow-600 bg-yellow-50"},
  {label:"Approved answers",value:"5",detail:"Enabled in the sample knowledge base",colour:"border-t-emerald-500 bg-emerald-50"},
];

export default function DealerPlatformPreview() {
  return <section id="dealer-platform" aria-labelledby="dealer-platform-heading" className="mt-16 scroll-mt-40 border-t border-white/10 pt-14 md:mt-20 md:pt-16">
    <div className="mb-8 grid gap-6 lg:grid-cols-2 lg:items-end">
      <div><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F5B800]">Your dealership workspace</p><h2 id="dealer-platform-heading" className="mt-4 font-heading text-3xl font-bold leading-tight tracking-[-0.04em] text-white md:text-4xl">A confident assistant.<br/><span className="text-[#F5B800]">A more connected dealership.</span></h2></div>
      <p className="text-sm leading-7 text-white/65">The dealer platform brings your assistant, stock, knowledge and customer conversations into one workspace. See the overview your team uses to understand what needs attention and keep the assistant up to date.</p>
    </div>
    <div className="overflow-hidden rounded-2xl border border-[#F5B800]/40 shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#10171b] px-5 py-3"><span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5B800]">AutoSalesAI · Dealer platform overview</span><span className="text-[10px] text-white/55">Product illustration · sample figures</span></div>
      <div className="grid bg-[#f4f5f7] text-[#172330] lg:grid-cols-[175px_minmax(0,1fr)]">
        <aside aria-label="Platform areas shown in this illustration" className="hidden border-r border-slate-200 bg-white p-4 lg:block">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-5"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5B800] text-lg font-black text-black">A</span><div><p className="text-sm font-bold">AutoSales<span className="text-amber-600">AI</span></p><p className="mt-1 text-[7px] uppercase tracking-[0.2em] text-slate-500">Dealer platform</p></div></div>
          <div className="my-4 flex items-center gap-2 border-b border-slate-100 pb-4"><Car size={18} className="text-amber-600"/><div><p className="text-[11px] font-bold">Your dealership</p><p className="mt-1 text-[9px] text-slate-500">Sales workspace</p></div></div>
          <p className="mb-3 text-[8px] uppercase tracking-[0.2em] text-slate-400">Workspace</p>
          <ul className="space-y-1">{areas.map((item,index)=><li key={item.label} className={`flex items-center gap-2 rounded-lg px-2 py-3 text-[10px] ${index===0 ? "bg-amber-50 font-bold text-amber-700" : "text-slate-600"}`}><item.icon size={14} aria-hidden="true"/>{item.label}</li>)}</ul>
          <div className="mt-6 border-t border-slate-100 pt-4 text-[9px] leading-5 text-slate-500">Dealership account<br/><span className="font-semibold text-slate-700">Owner workspace</span></div>
        </aside>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-4 sm:px-6"><p className="text-[10px] text-slate-500">Workspace <span className="px-2 text-slate-300">/</span><span className="text-slate-800">Overview</span></p><span className="rounded bg-emerald-50 px-2 py-1 text-[8px] font-semibold text-emerald-700">Example workspace</span></div>
          <div className="space-y-5 p-4 sm:p-6">
            <div><p className="text-[8px] font-bold uppercase tracking-[0.18em] text-amber-700">Your dealership workspace</p><h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">Your sales assistant, at a glance</h3><p className="mt-2 text-[11px] leading-6 text-slate-500">Keep your knowledge current, your stock accurate and every conversation moving forward.</p></div>
            <div className="grid gap-6 rounded-xl border-t-4 border-[#F5B800] bg-gradient-to-br from-[#352e24] via-[#202b33] to-[#152733] p-5 text-white sm:p-7 xl:grid-cols-[1.2fr_1fr]">
              <div className="flex flex-col justify-center"><p className="w-fit rounded border border-white/15 bg-white/5 px-2 py-1 text-[7px] font-bold uppercase tracking-[0.2em] text-[#F5B800]">Your AI sales assistant</p><h4 className="mt-5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">A confident assistant.<br/>A more connected dealership.</h4><p className="mt-3 max-w-sm text-[11px] leading-6 text-white/65">One place to shape your answers, check your stock and understand your customer conversations.</p><Link href="#demo" className="mt-5 inline-flex min-h-11 w-fit items-center gap-3 rounded-lg bg-[#F5B800] px-4 py-3 text-[10px] font-bold text-black hover:bg-[#ffd24d]">Try a conversation<ArrowRight size={13} aria-hidden="true"/></Link></div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4"><div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3"><p className="text-xs font-bold">Your dealership</p><span className="text-[8px] text-white/40">Stock snapshot</span></div><div className="my-4 flex items-center gap-3"><span className="text-4xl font-bold text-[#F5B800]">57</span><span className="max-w-32 text-[10px] leading-5 text-white/75">vehicles advertised in recorded stock</span></div><div className="grid grid-cols-4 gap-1.5">{[["14","Automatic"],["43","Manual"],["40","Petrol"],["17","Diesel"]].map(([value,label])=><div key={label} className="rounded-lg bg-white/5 px-1 py-3 text-center"><p className="text-lg font-bold">{value}</p><p className="mt-1 text-[7px] text-white/60">{label}</p></div>)}</div><p className="mt-3 border-b border-white/10 pb-3 text-[8px] leading-5 text-white/50">Based on illustrative recorded stock; availability needs confirmation.</p><p className="mt-3 text-[9px] font-semibold text-[#F5B800]">Stock, specification and availability in one view</p></div>
            </div>
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">{metrics.map(item=><div key={item.label} className={`rounded-lg border border-slate-200 border-t-[3px] p-4 ${item.colour}`}><p className="text-[9px] text-slate-600">{item.label}</p><p className="mt-2 text-2xl font-bold">{item.value}</p><p className="mt-2 text-[8px] leading-4 text-slate-500">{item.detail}</p></div>)}</div>
            <div className="grid gap-4 rounded-xl border border-slate-200 bg-white p-4 xl:grid-cols-[1fr_1.5fr]"><div><p className="text-[8px] font-bold uppercase tracking-[0.18em] text-amber-700">Sales follow-up</p><h4 className="mt-2 text-base font-semibold">Enquiries needing attention</h4><p className="mt-2 text-[10px] leading-5 text-slate-500">Review your queues, understand the conversation and plan your team’s next step.</p></div><div className="grid grid-cols-3 gap-2">{[["151","Unassigned","Ready for your team"],["0","Pending","Review next steps"],["1","Completed","Follow-up finished"]].map(([value,label,detail],index)=><div key={label} className={`rounded-lg border p-3 ${index===2 ? "border-emerald-200 bg-emerald-50" : "border-amber-200 bg-amber-50"}`}><p className="text-2xl font-bold">{value}</p><p className="mt-2 text-[9px] font-semibold">{label}</p><p className="mt-1 text-[8px] leading-4 text-slate-500">{detail}</p></div>)}</div></div>
            <div className="grid gap-3 sm:grid-cols-3">{[{icon:BookOpen,title:"Knowledge & answers",text:"Keep dealership information and approved answers in view."},{icon:Car,title:"Inventory health",text:"Review the stock information your assistant relies on."},{icon:Settings2,title:"Assistant controls",text:"Manage guidance, appearance and setup in your workspace."}].map(item=><div key={item.title} className="rounded-lg border border-slate-200 bg-white p-4"><item.icon size={17} className="text-amber-600" aria-hidden="true"/><h4 className="mt-3 text-xs font-bold">{item.title}</h4><p className="mt-2 text-[10px] leading-5 text-slate-500">{item.text}</p></div>)}</div>
          </div>
        </div>
      </div>
      <p className="border-t border-white/10 bg-[#10171b] px-5 py-4 text-[10px] leading-6 text-white/50">Illustrative platform overview based on the dealer workspace. Figures are examples, not live customer activity. Navigation labels show platform areas; this public illustration does not open private administration screens.</p>
    </div>
    <div className="mt-7 flex flex-col justify-between gap-4 rounded-2xl border border-[#F5B800]/20 bg-[#F5B800]/[0.04] p-6 sm:flex-row sm:items-center"><div><h3 className="text-base font-bold text-white">See the whole dealership workflow.</h3><p className="mt-2 text-xs leading-6 text-white/55">Explore the customer conversation and the dealer platform in a personalised demonstration.</p></div><Link href="/book-demo" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#F5B800] px-5 py-3 text-xs font-bold text-black hover:bg-[#ffd24d]">Book a dealership demo<ArrowRight size={15} aria-hidden="true"/></Link></div>
  </section>;
}
