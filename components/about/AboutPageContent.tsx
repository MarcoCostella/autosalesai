import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Check, ChartNoAxesCombined,
  MessageSquare, ShieldCheck, Users, Settings2, Workflow,
} from "lucide-react";
import type { ReactNode } from "react";

const container = "mx-auto max-w-[1280px] px-6 md:px-10";
const heading = "font-heading text-3xl font-bold leading-[1.12] tracking-[-0.04em] md:text-4xl lg:text-[44px]";
const paragraph = "text-[15px] leading-8 text-white/65";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B800]";

function Eyebrow({ children, cyan = false }: { children: ReactNode; cyan?: boolean }) {
  return <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${cyan ? "text-[#00BDF2]" : "text-[#F5B800]"}`}>{children}</p>;
}

function ActionLink({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <Link href={href} className={`inline-flex min-h-12 items-center justify-center gap-3 rounded-lg px-6 py-3 text-sm font-bold transition ${focus} ${secondary ? "border border-white/30 bg-black/25 text-white hover:border-[#F5B800]/70" : "border border-[#F5B800] bg-[#F5B800] text-black hover:bg-[#ffd24d]"}`}>{children}<ArrowRight aria-hidden="true" size={17} className="shrink-0" /></Link>;
}

export default function AboutPageContent() {
  return (
    <div className="overflow-hidden bg-[#020506] text-white">
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <Image src="/images/how-it-works/how-it-works-hero.JPG" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[65%_center]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,5,6,0.98)_0%,rgba(2,5,6,0.87)_35%,rgba(2,5,6,0.30)_78%,rgba(2,5,6,0.25)_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#020506] via-transparent to-black/10" />
        <div className={`${container} grid min-h-[590px] items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.3fr_0.7fr]`}>
          <div>
            <Eyebrow>About AutoSalesAI</Eyebrow>
            <h1 className="mt-5 max-w-[760px] font-heading text-[42px] font-bold leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-[64px]">Independent in spirit <span className="mt-2 block text-[#F5B800]">Intelligent by design</span></h1>
            <p className="mt-6 max-w-[620px] text-base leading-8 text-white/80 md:text-lg">Practical AI for the decisions, conversations and everyday demands of independent used-car retail.</p>
            <p className="mt-4 max-w-[580px] text-sm leading-7 text-white/60">AutoSalesAI brings sales assistance and market intelligence into one dealer-focused offering, with a clear purpose: help you spend less time chasing information and more time moving your business forward.</p>
            <div className="mt-8 flex flex-wrap gap-3"><ActionLink href="/book-demo">Talk about your dealership</ActionLink><ActionLink href="/about#our-purpose" secondary>Discover our approach</ActionLink></div>
          </div>
          <div className="self-end rounded-2xl border border-white/20 bg-[#020506]/70 p-6 backdrop-blur-sm lg:mb-3 lg:ml-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/50">Our focus</p>
            <p className="mt-3 font-heading text-2xl font-bold leading-tight tracking-[-0.03em]">The dealer behind<br />every decision.</p>
            <div className="mt-5 flex items-center gap-3 border-t border-white/15 pt-4 text-sm"><span className="font-bold text-[#F5B800]">Sell smarter.</span><span className="h-4 w-px bg-white/20" /><span className="font-bold text-[#00BDF2]">Buy smarter.</span></div>
          </div>
        </div>
      </section>

      <section aria-label="Our approach at a glance" className="border-b border-white/10 bg-[#080e11]">
        <div className={`${container} grid gap-6 py-7 sm:grid-cols-3`}>
          {[{ icon: Users, title: "Built for independent dealers", text: "Your business is the starting point." }, { icon: Settings2, title: "Configured around your work", text: "Stock, conversations and commercial priorities." }, { icon: ShieldCheck, title: "Human judgement stays central", text: "AI supports. Your team decides." }].map(item => <div key={item.title} className="flex items-start gap-3"><item.icon size={22} aria-hidden="true" className="mt-1 shrink-0 text-[#F5B800]" /><div><h2 className="text-sm font-bold">{item.title}</h2><p className="mt-1 text-xs leading-6 text-white/50">{item.text}</p></div></div>)}
        </div>
      </section>

      <section id="our-purpose" className="scroll-mt-40 py-16 md:py-20">
        <div className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div className="relative min-h-[370px] overflow-hidden rounded-3xl border border-white/15 md:min-h-[480px]">
            <Image src="/images/how-it-works/real-inventory.png" alt="Used vehicles arranged in a warmly lit showroom" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[40%_center]" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 md:p-9"><Eyebrow>The reality of independent retail</Eyebrow><p className="mt-3 max-w-[370px] font-heading text-2xl font-bold leading-snug tracking-[-0.03em] md:text-3xl">Every car is capital.<br />Every conversation matters.</p></div>
          </div>
          <div>
            <Eyebrow>Why we exist</Eyebrow>
            <h2 className={`${heading} mt-4`}>Your time should go further<br /><span className="text-white/50">So should your information</span></h2>
            <p className={`${paragraph} mt-6`}>Independent dealers balance buying, preparation, pricing, advertising, customer enquiries and handovers. A decision about one vehicle can affect cash flow, forecourt space and the next buying opportunity.</p>
            <p className={`${paragraph} mt-4`}>At the same time, buyers expect useful answers when they are ready to ask. Information spread across systems and conversations can make it harder to see what needs attention.</p>
            <p className={`${paragraph} mt-4`}>AutoSalesAI exists to make AI useful in that working day: helping a team handle a vehicle enquiry, giving context to a buying opportunity and making the next action clearer.</p>
          </div>
        </div>
      </section>











      <section className="py-16 md:py-20">
        <div className={`${container} grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14`}>
          <div><Eyebrow>A dealer’s perspective</Eyebrow><h2 className={`${heading} mt-4`}>The experience matters<br />as much as the technology</h2><p className={`${paragraph} mt-5`}>The Dealership’s implementation focused on a more intuitive, automotive-specific customer conversation. Read what the work involved and how owner Ray Bishop described the assistant.</p><Link href="/case-studies/the-dealership" className={`mt-6 inline-flex min-h-11 items-center gap-2 rounded text-sm font-bold text-[#F5B800] ${focus}`}>Read The Dealership’s story<ArrowUpRight aria-hidden="true" size={18}/></Link></div>
          <figure className="rounded-3xl border border-[#F5B800]/25 bg-[radial-gradient(ellipse_at_top_right,rgba(245,184,0,0.09),transparent_75%)] p-7 md:p-10"><MessageSquare aria-hidden="true" size={30} className="text-[#F5B800]/70"/><blockquote className="mt-6 font-heading text-2xl font-semibold leading-relaxed tracking-[-0.025em] md:text-3xl">“The AI assistant behaves much more like a member of the sales team than a traditional chatbot.”</blockquote><figcaption className="mt-7 border-t border-white/10 pt-5"><span className="block text-sm font-bold">Ray Bishop</span><span className="mt-1 block text-xs text-white/50">Owner, The Dealership</span></figcaption></figure>
        </div>
      </section>

      <section className="relative isolate border-t border-white/10">
        <Image src="/images/how-it-works/retail.JPG" alt="" fill sizes="100vw" className="-z-20 object-cover"/>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#020506]/95 via-[#020506]/85 to-[#020506]/40"/>
        <div className={`${container} py-16 md:py-20`}><Eyebrow>The next step starts with your business</Eyebrow><h2 className={`${heading} mt-4 max-w-[760px]`}>Tell us where your dealership<br /><span className="text-[#F5B800]">wants to go next</span></h2><p className="mt-6 max-w-[650px] text-base leading-8 text-white/75">Better enquiry handling? More context before a bid? A clearer picture of your stock? Let’s explore where AutoSalesAI could make a useful difference.</p><div className="mt-8 flex flex-wrap gap-3"><ActionLink href="/book-demo">Book a personalised demo</ActionLink><ActionLink href="/ai-sales-assistant#demo" secondary>Try the guided example</ActionLink></div><p className="mt-7 text-xs leading-6 text-white/45">AutoSalesAI is operated by AutosalesAI Ltd, a UK company.<br/>Prefer to talk first? <a href="mailto:contact@autosalesai.co.uk" className="text-white/70 underline underline-offset-4">contact@autosalesai.co.uk</a> · <span className="text-white/70 ">07929 023079</span></p></div>
      </section>
    </div>
  );
}
