"use client";

import { useState } from "react";
import MarketIntelligenceNavigation from "./MarketIntelligenceNavigation";
import AboutNavigation from "./AboutNavigation";
import HomeNavigation from "./HomeNavigation";
import SalesAssistantNavigation from "./SalesAssistantNavigation";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  ["Home", "/"],
  ["AI Sales Assistant", "/ai-sales-assistant"],
  ["Market Intelligence", "/market-intelligence"],
  ["Case Studies", "/case-studies"],
  ["About", "/about"],
  ["Book Demo", "/book-demo"]
];

const marketNavigation = [
  ["Overview", "/market-intelligence/dashboard"],
  ["Opportunities", "/market-intelligence/opportunities"],
  ["Auctions", "/market-intelligence/auctions"],
  ["Portfolio", "/market-intelligence/portfolio"],
  ["Watchlist", "/market-intelligence/watchlist"],
  ["Analytics", "/market-intelligence/analytics"],
  ["Reports", "/market-intelligence/reports"],
  ["Settings", "/market-intelligence/settings"]
];

function productNavigationColour(href: string, active: boolean) {
  if (href.startsWith("/market-intelligence")) return active ? "text-[#00BDF2]" : "text-[#00BDF2]/85 hover:text-[#70e1ff]";
  if (href.startsWith("/ai-sales-assistant")) return active ? "text-[#F5B800]" : "text-[#F5B800]/85 hover:text-[#ffd24d]";
  return active ? "text-brand-gold" : "text-white hover:text-brand-gold";
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const inMarketIntelligence = pathname.startsWith("/market-intelligence");

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/95 backdrop-blur">
      <div className="mx-auto flex min-h-[104px] max-w-[1440px] items-center justify-between min-[700px]:justify-center min-[1200px]:justify-between gap-5 px-5 py-3 md:px-8 min-[1200px]:min-h-[120px] min-[1400px]:px-12">
        <Link href="/" aria-label="AutoSalesAI home" className="relative flex shrink-0 items-center">
          <div className="absolute inset-0 rounded-full bg-brand-gold/10 blur-3xl" />

          <span className="relative z-10 block w-[190px] md:w-[250px] min-[1200px]:w-[230px] min-[1400px]:w-[280px]">
            <span className="relative block aspect-[3.3] overflow-hidden" aria-hidden="true">
              <Image
                src="/images/autosalesai-dealer-tagline-logo.png"
                alt=""
                width={1774}
                height={887}
                priority
                sizes="(min-width:1400px) 331px, (min-width:1200px) 272px, (min-width:768px) 295px, 225px"
                className="absolute left-[-8%] top-[-25%] h-auto w-[118%] max-w-none"
              />
            </span>
            <span className="mt-2 block text-center font-body text-[7.5px] font-semibold uppercase leading-[1.4] tracking-[0.03em] text-white md:text-[9px] min-[1200px]:text-[8px] min-[1400px]:text-[10px]">
              <span className="block whitespace-nowrap">AI Sales Assistant &amp; Market Intelligence</span>
              <span className="mt-1 block tracking-[0.22em]">For Car Dealers</span>
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-4 min-[1200px]:flex min-[1400px]:gap-6">
          {navigation.slice(0, 5).map(([label, href]) => href === "/" ? <HomeNavigation key={href} /> : href === "/ai-sales-assistant" ? <SalesAssistantNavigation key={href} /> : href === "/market-intelligence" ? <MarketIntelligenceNavigation key={href} /> : href === "/about" ? <AboutNavigation key={href} /> : (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`inline-flex min-h-11 items-center whitespace-nowrap text-[11px] min-[1400px]:text-[12px] font-bold uppercase tracking-[0.12em] transition ${
                productNavigationColour(href, pathname === href || (href !== "/" && pathname.startsWith(href)))
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="/book-demo"
          className="hidden shrink-0 items-center whitespace-nowrap rounded-lg border border-brand-gold/80 px-5 py-4 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-gold transition hover:bg-brand-gold hover:text-black min-[1200px]:inline-flex min-[1400px]:px-7 min-[1400px]:text-[12px]"
        >
          Book A Demo
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex border border-brand-gold/70 px-4 py-3 text-[12px] font-bold uppercase tracking-[0.18em] text-brand-gold min-[700px]:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen} aria-controls="mobile-navigation"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <nav aria-label="Tablet navigation" className="mx-auto hidden max-w-[1440px] flex-wrap items-center justify-center gap-x-5 border-t border-white/10 px-5 py-1 min-[700px]:flex min-[1200px]:hidden">
        {navigation.map(([label, href]) => href === "/" ? <HomeNavigation key={href} /> : href === "/ai-sales-assistant" ? <SalesAssistantNavigation key={href} /> : href === "/market-intelligence" ? <MarketIntelligenceNavigation key={href} /> : href === "/about" ? <AboutNavigation key={href} /> : (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={`inline-flex min-h-11 items-center whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.10em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-gold ${productNavigationColour(href, pathname === href || (href !== "/" && pathname.startsWith(href)))}`}>
            {label === "Book Demo" ? "Book a Demo" : label}
          </Link>
        ))}
      </nav>

      {menuOpen && (
        <div id="mobile-navigation" className="phone-navigation max-h-[calc(100dvh-104px)] overflow-y-auto overscroll-contain border-t border-white/10 bg-black px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] min-[700px]:hidden">
          <nav className="flex flex-col gap-2">
            {navigation.map(([label, href]) => href === "/" ? <HomeNavigation key={href} mobile onNavigate={()=>setMenuOpen(false)} /> : href === "/ai-sales-assistant" ? <SalesAssistantNavigation key={href} mobile onNavigate={()=>setMenuOpen(false)} /> : href === "/market-intelligence" ? <MarketIntelligenceNavigation key={href} mobile onNavigate={()=>setMenuOpen(false)} /> : href === "/about" ? <AboutNavigation key={href} mobile onNavigate={()=>setMenuOpen(false)} /> : (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`border border-white/10 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] transition ${productNavigationColour(href, pathname === href)}`}
              >
                {label}
              </Link>
            ))}

            {inMarketIntelligence && (
              <div className="mt-2 border-t border-[#00BDF2]/30 pt-5">
                <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#00BDF2]">
                  Market Intelligence
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {marketNavigation.map(([label, href]) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      className={`border px-3 py-3 text-[10px] font-bold uppercase tracking-[0.10em] transition ${
                        pathname === href
                          ? "border-[#00BDF2] bg-[#00BDF2]/10 text-[#00BDF2]"
                          : "border-white/10 text-white hover:border-[#00BDF2] hover:text-[#00BDF2]"
                      }`}
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

