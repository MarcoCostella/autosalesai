import DealerPlatformPreview from "@/components/demo/DealerPlatformPreview";
import { pageMetadata } from "@/lib/seo";
export const metadata=pageMetadata("Dealer Platform | AutoSalesAI","Explore the AI Sales Assistant dealer workspace: stock, knowledge, customer conversations and team follow-up in one illustrative overview.","/ai-sales-assistant/dealer-platform");
export default function Page(){return <main className="bg-[#020506] text-white"><div className="mx-auto max-w-[1200px] px-6 py-12 md:px-10 md:py-16"><DealerPlatformPreview/></div></main>;}
