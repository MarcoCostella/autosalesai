import { MarketFAQSection } from "@/components/market-intelligence/marketing/MarketExploreSections";
import { pageMetadata } from "@/lib/seo";
export const metadata=pageMetadata("Market Intelligence FAQs | AutoSalesAI","Answers about sample data, buying indicators, costs and Market Intelligence implementation.","/market-intelligence/faqs");
export default function Page(){return <main className="bg-[#020506] text-white"><MarketFAQSection/></main>;}
