import FAQSection from "@/components/homepage/FAQSection";
import { pageMetadata } from "@/lib/seo";
export const metadata=pageMetadata("Frequently Asked Questions | AutoSalesAI","Answers to common questions about AutoSalesAI products, setup, pricing and support.","/faqs");
export default function Page(){return <main className="bg-[#020506] text-white"><FAQSection/></main>;}
