import { OurMission } from "@/components/about/AboutSections";
import { pageMetadata } from "@/lib/seo";
export const metadata=pageMetadata("Our Mission | AutoSalesAI","Discover our mission and the practical approach behind AutoSalesAI for car dealers.","/about/our-mission");
export default function Page(){return <main className="overflow-hidden bg-[#020506] text-white"><OurMission/></main>;}
