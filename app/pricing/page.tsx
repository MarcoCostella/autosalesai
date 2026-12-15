import PricingPlans from "@/components/homepage/PricingPlans";
import { pageMetadata } from "@/lib/seo";
export const metadata=pageMetadata("Solutions & Pricing | AutoSalesAI","Compare AI Sales Assistant, Market Intelligence and Complete AutoSalesAI, with pricing tailored to your dealership.","/pricing");
export default function Page(){return <main className="bg-[#020506] text-white"><section className="relative overflow-hidden border-t border-white/10 bg-[#020506] py-14">

        {/* CINEMATIC HERO BACKGROUND */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] overflow-hidden">

          {/* FULL-WIDTH AUTOMOTIVE IMAGE */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-[0.72]"
            style={{
              backgroundImage: "url('/images/home/home-hero-car.png')",
              backgroundPosition: "center 38%",
            }}
          />

          {/* DARKEN LEFT / RIGHT EDGES */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-black/35" />

          {/* KEEP HEADING LEGIBLE */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/30 to-[#020506]" />

          {/* GOLD SUNSET GLOW */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 82% 18%, rgba(235,173,26,0.20), transparent 28%)",
            }}
          />

        </div>



        {/* FINAL BOTTOM FADE INTO CARDS */}
        <div className="pointer-events-none absolute inset-x-0 top-[285px] h-[170px] bg-gradient-to-b from-transparent to-[#020506]" />

        <div className="relative mx-auto max-w-[1460px] px-6 xl:px-8">

          {/* HEADING */}
          <div className="mx-auto max-w-[850px] text-center">

            <div className="flex items-center justify-center gap-5">
              <div className="h-px w-[105px] bg-gradient-to-r from-transparent to-[#D6A400]" />

              <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-[#E0A800]">
                Flexible Dealer Solutions
              </p>

              <div className="h-px w-[105px] bg-gradient-to-l from-transparent to-[#D6A400]" />
            </div>

            <h1 className="mt-4 text-[38px] font-bold tracking-[-0.04em] text-white md:text-[50px]">
              Powerful tools{" "}
              <span className="text-[#E5AD18]">
                Flexible pricing
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-[700px] text-[14px] leading-6 text-white/70">
              Whether you want to capture more sales, buy smarter, or do both,
              AutoSalesAI scales with your ambition.
            </p>

          </div>

          <PricingPlans />

          {/* BENEFIT STRIP — OPTION 2 PREMIUM IMAGE PANELS */}
          <div className="mt-7 grid overflow-hidden rounded-[18px] border border-white/30 bg-[#030708] shadow-[0_20px_55px_rgba(0,0,0,0.42)] sm:grid-cols-2 lg:grid-cols-4">

            {/* MORE LEADS */}
            <div className="group relative h-[195px] overflow-hidden border-b border-white/20 sm:border-r lg:border-b-0">

              <img
                src="/images/how-it-works/how-it-works-hero.JPG"
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-center opacity-90 transition-transform duration-500 "
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/38 to-black/5" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

              <div className="relative z-10 flex h-full items-center gap-6 px-7">

                <div className="flex h-[86px] w-[86px] shrink-0 items-center justify-center rounded-[17px] border-2 border-[#F2BC00] bg-black/65 shadow-[0_0_30px_rgba(242,188,0,0.20)]">

                  <div className="flex items-end gap-[5px]">
                    <span className="h-[24px] w-[9px] rounded-[1px] bg-[#F2BC00]" />
                    <span className="h-[39px] w-[9px] rounded-[1px] bg-[#F2BC00]" />
                    <span className="h-[55px] w-[9px] rounded-[1px] bg-[#F2BC00]" />
                  </div>

                </div>

                <div className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                  <p className="whitespace-nowrap text-[22px] font-bold tracking-[-0.025em] text-white">
                    More leads
                  </p>

                  <p className="mt-2 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.28em] text-white/75">
                    Increase sales
                  </p>
                </div>

              </div>
            </div>

            {/* SMARTER STOCK */}
            <div className="group relative h-[195px] overflow-hidden border-b border-white/20 lg:border-b-0 lg:border-r">

              <img
                src="/images/how-it-works/real-inventory.png"
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-center opacity-90 transition-transform duration-500 "
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#001018]/90 via-black/35 to-black/5" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

              <div className="relative z-10 flex h-full items-center gap-6 px-7">

                <div className="flex h-[86px] w-[86px] shrink-0 items-center justify-center rounded-[17px] border-2 border-cyan-400 bg-black/65 shadow-[0_0_30px_rgba(34,211,238,0.18)]">

                  <div className="relative h-[42px] w-[58px]">

                    <div className="absolute bottom-[5px] left-[6px] h-[24px] w-[46px] rounded-[8px] border-[4px] border-cyan-400" />

                    <div className="absolute left-[13px] top-[1px] h-[22px] w-[32px] rounded-t-[13px] border-x-[4px] border-t-[4px] border-cyan-400" />

                    <span className="absolute bottom-0 left-[10px] h-[9px] w-[9px] rounded-full bg-cyan-400" />

                    <span className="absolute bottom-0 right-[10px] h-[9px] w-[9px] rounded-full bg-cyan-400" />

                  </div>

                </div>

                <div className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                  <p className="whitespace-nowrap text-[22px] font-bold tracking-[-0.025em] text-white">
                    Smarter stock
                  </p>

                  <p className="mt-2 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.28em] text-white/75">
                    Buy smarter
                  </p>
                </div>

              </div>
            </div>

            {/* HIGHER MARGINS */}
            <div className="group relative h-[195px] overflow-hidden border-r border-white/20">

              <img
                src="/images/pricing/higher-margins.png"
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-center opacity-90 transition-transform duration-500 "
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/86 via-[#130d00]/38 to-black/5" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

              <div className="relative z-10 flex h-full items-center gap-6 px-7">

                <div className="flex h-[86px] w-[86px] shrink-0 items-center justify-center rounded-[17px] border-2 border-[#00BDF2] bg-black/65 shadow-[0_0_30px_rgba(0,189,242,0.20)]">

                  <div className="relative h-[52px] w-[52px]">

                    <div className="absolute left-[5px] top-[2px] h-[15px] w-[42px] rounded-[50%] border-[4px] border-[#00BDF2]" />

                    <div className="absolute left-[5px] top-[15px] h-[15px] w-[42px] rounded-[50%] border-[4px] border-[#00BDF2]" />

                    <div className="absolute left-[5px] top-[28px] h-[15px] w-[42px] rounded-[50%] border-[4px] border-[#00BDF2]" />

                  </div>

                </div>

                <div className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                  <p className="whitespace-nowrap text-[22px] font-bold tracking-[-0.025em] text-white">
                    Higher margins
                  </p>

                  <p className="mt-2 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.28em] text-white/75">
                    Greater profitability
                  </p>
                </div>

              </div>
            </div>

            {/* REAL RESULTS */}
            <div className="group relative h-[195px] overflow-hidden">

              <img
                src="/images/home/home-hero-car.png"
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-center opacity-88 transition-transform duration-500 "
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#001018]/90 via-black/35 to-black/5" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

              <div className="relative z-10 flex h-full items-center gap-6 px-7">

                <div className="flex h-[86px] w-[86px] shrink-0 items-center justify-center rounded-[17px] border-2 border-cyan-400 bg-black/65 shadow-[0_0_30px_rgba(34,211,238,0.18)]">

                  <div className="relative h-[52px] w-[55px]">

                    <div className="absolute left-[4px] top-[29px] h-[5px] w-[43px] -rotate-45 rounded-full bg-cyan-400" />

                    <div className="absolute right-[3px] top-[5px] h-[22px] w-[5px] rounded-full bg-cyan-400" />

                    <div className="absolute right-[3px] top-[5px] h-[5px] w-[22px] rounded-full bg-cyan-400" />

                  </div>

                </div>

                <div className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                  <p className="whitespace-nowrap text-[22px] font-bold tracking-[-0.025em] text-white">
                    Real results
                  </p>

                  <p className="mt-2 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.28em] text-white/75">
                    A stronger business
                  </p>
                </div>

              </div>
            </div>

          </div>
          <p className="mx-auto mt-6 max-w-[900px] text-center text-[11px] leading-6 text-white/50">
            No off-the-shelf package. We configure AutoSalesAI around how your
            dealership operates, your stock profile and the capabilities you need.
          </p>

        </div>
      </section></main>;}
