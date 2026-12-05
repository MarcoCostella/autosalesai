import { FeaturedStudy } from "@/components/case-studies/DealerStory";

export default function CaseStudyPreview() {
  return (
    <section className="border-t border-white/10 bg-[#020506] py-12 md:py-16">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="max-w-[700px]">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F5B800]">A dealership’s perspective</p>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-[-0.035em] text-white md:text-4xl">See a real dealership implementation.</h2>
          <p className="mt-4 text-sm leading-7 text-white/65">Explore the brief, the five-day rollout and feedback from the owner of The Dealership.</p>
        </div>
        <details className="group mt-6">
          <summary className="inline-flex min-h-12 cursor-pointer list-none items-center gap-4 rounded-lg border border-[#F5B800]/60 bg-[#F5B800] px-5 py-3 text-sm font-bold text-black transition-colors hover:bg-[#ffd24d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B800] [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">View customer story</span>
            <span className="hidden group-open:inline">Hide customer story</span>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"><path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </summary>
          <div className="mt-7"><FeaturedStudy /></div>
        </details>
      </div>
    </section>
  );
}
