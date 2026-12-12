import Image from "next/image";
import Link from "next/link";
import PricingPlans from "@/components/homepage/PricingPlans";
import FAQSection from "@/components/homepage/FAQSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("AI Software for UK Car Dealers | AutoSalesAI", "AI sales assistance and market intelligence for independent UK dealerships. Explore customer enquiries, stock decisions and a personalised demo.", "/");
const products = [
  {name:"AI Sales Assistant", title:"Turn interest into the next conversation", description:"Help buyers explore your stock, capture their requirements and prepare a clearer handover for your sales team — around the clock.", image:"/images/demo-qashqai.png", href:"/ai-sales-assistant", colour:"#F5B800", label:"Sell smarter"},
  {name:"Market Intelligence", title:"A clearer picture before you buy", description:"Bring market context, preparation costs and buying limits into one assessment. Challenge the assumptions before committing capital.", image:"/images/how-it-works/feature-vehicle-market-analysis.JPG", href:"/market-intelligence", colour:"#00BDF2", label:"Buy smarter"},
];
export default function HomePage(){return <main className="bg-[#020506] text-white">
  <section id="overview" className="relative isolate scroll-mt-40 overflow-hidden border-b border-white/10">
    <Image src="/images/home/home-hero-car.png" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[65%_50%]"/>
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/75 to-black/20"/>
    <div className="mx-auto flex min-h-[540px] max-w-[1440px] items-center px-6 py-16 md:min-h-[610px] md:px-10 lg:px-12">
      <div className="max-w-[650px]">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/80">Built for car dealers</p>
        <h1 className="mt-5 font-heading text-5xl font-bold leading-[1.04] tracking-[-0.045em] md:text-7xl">Smarter Decisions<span className="mt-2 block text-[#F5B800]">Higher Profits</span></h1>
        <p className="mt-7 max-w-[540px] text-base leading-7 text-white/80 md:text-lg">An AI Sales Assistant for your customer enquiries. Market Intelligence for your stock decisions. Two focused tools, built around your dealership.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/ai-sales-assistant" className="inline-flex min-h-12 items-center rounded-lg bg-[#F5B800] px-5 py-3 text-sm font-bold text-black hover:bg-[#ffd24d]">Explore AI Sales Assistant <span aria-hidden="true" className="ml-3">→</span></Link>
          <Link href="/market-intelligence" className="inline-flex min-h-12 items-center rounded-lg border border-[#00BDF2] bg-black/50 px-5 py-3 text-sm font-bold text-[#00BDF2] hover:bg-[#00BDF2]/10">Explore Market Intelligence <span aria-hidden="true" className="ml-3">→</span></Link>
        </div>
      </div>
    </div>
  </section>
  <section aria-label="Our products" className="mx-auto grid max-w-[1280px] gap-6 px-6 py-16 md:grid-cols-2 md:px-10 md:py-20">
    {products.map(product=><article key={product.name} className="overflow-hidden rounded-2xl border bg-[#0b1215]" style={{borderColor:product.colour+"55"}}>
      <div className="relative h-56"><Image src={product.image} alt="" fill sizes="(min-width:768px) 50vw,100vw" className="object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-[#0b1215] to-transparent"/></div>
      <div className="px-7 pb-8"><p className="text-xs font-bold uppercase tracking-[0.16em]" style={{color:product.colour}}>{product.name} · {product.label}</p><h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight">{product.title}</h2><p className="mt-4 text-sm leading-7 text-white/70">{product.description}</p><Link href={product.href} className="mt-5 inline-flex min-h-11 items-center gap-3 text-sm font-bold hover:underline" style={{color:product.colour}}>Explore {product.name}<span aria-hidden="true">→</span></Link></div>
    </article>)}
  </section>
  <section id="how-it-works" className="scroll-mt-40 border-y border-white/10 bg-[#080e11] py-16">
    <div className="mx-auto max-w-[1280px] px-6 md:px-10"><p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">How it works</p><h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">Support both sides of your dealership</h2><div className="mt-9 grid gap-8 md:grid-cols-3">
      {[{title:"Assess the opportunity",text:"Review stock, market context and costs with Market Intelligence.",colour:"#00BDF2"},{title:"Engage the buyer",text:"Help customers find relevant vehicles and explore their next step with the AI Sales Assistant.",colour:"#F5B800"},{title:"Keep your team informed",text:"Bring buyer requirements and vehicle interest into a dedicated dealer workspace.",colour:"#F5B800"}].map((step,i)=><div key={step.title}><p className="text-xs font-bold" style={{color:step.colour}}>0{i+1}</p><h3 className="mt-3 text-xl font-bold">{step.title}</h3><p className="mt-3 text-sm leading-7 text-white/65">{step.text}</p></div>)}
    </div></div>
  </section>
  <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-10"><div className="rounded-2xl border border-[#F5B800]/25 bg-[#100e07] p-7 md:p-10"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B800]">A dealership’s perspective</p><h2 className="mt-4 text-3xl font-bold tracking-tight">See AutoSalesAI in a real dealership</h2><p className="mt-4 max-w-[650px] text-sm leading-7 text-white/70">Explore The Dealership’s five-day implementation and feedback from its owner on an assistant configured around their sales process.</p><Link href="/case-studies/the-dealership" className="mt-5 inline-flex min-h-11 items-center gap-3 text-sm font-bold text-[#F5B800] hover:underline">Read the customer story <span aria-hidden="true">→</span></Link></div></section>
  <section id="pricing" className="mx-auto max-w-[1280px] scroll-mt-40 px-6 pb-16 md:px-10"><h2 className="text-3xl font-bold tracking-tight">Solutions &amp; pricing</h2><p className="mt-4 text-sm leading-7 text-white/70">Choose either product or bring both together. Pricing is tailored to your dealership and agreed scope.</p><details className="mt-6 rounded-2xl border border-white/15 bg-[#080e11] p-5 md:p-7"><summary className="cursor-pointer text-base font-bold">Compare products and pricing options</summary><PricingPlans/></details></section>
  <FAQSection/>
  <section className="border-t border-white/10 px-6 py-16 text-center"><h2 className="text-3xl font-bold tracking-tight md:text-4xl">See what fits your dealership</h2><p className="mx-auto mt-4 max-w-[560px] text-sm leading-7 text-white/70">Tell us about your stock, your enquiries and your priorities. We’ll show you the capabilities relevant to your team.</p><Link href="/book-demo" className="mt-6 inline-flex min-h-12 items-center rounded-lg bg-[#F5B800] px-7 py-3 text-sm font-bold text-black hover:bg-[#ffd24d]">Book a Demo <span aria-hidden="true" className="ml-3">→</span></Link></section>
</main>;}
