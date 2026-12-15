import { OurProducts } from "@/components/about/AboutSections";
import { pageMetadata } from "@/lib/seo";
export const metadata=pageMetadata("Our Products | AutoSalesAI","Discover our products and the practical approach behind AutoSalesAI for car dealers.","/about/our-products");
export default function Page(){return <main className="overflow-hidden bg-[#020506] text-white"><OurProducts/></main>;}
