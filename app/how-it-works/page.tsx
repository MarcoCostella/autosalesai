import ConnectedWorkflow from "@/components/homepage/ConnectedWorkflow";
import { pageMetadata } from "@/lib/seo";
export const metadata=pageMetadata("How AutoSalesAI Works | AutoSalesAI","Explore the connected workflow from stock assessment and pricing to customer enquiries.","/how-it-works");
export default function Page(){return <main className="bg-[#020506] text-white"><ConnectedWorkflow/></main>;}
