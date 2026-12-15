import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { dealerGuides } from "@/lib/dealer-guides";
export default function sitemap():MetadataRoute.Sitemap {
 return ["/","/platform-overview","/how-it-works","/faqs","/ai-sales-assistant","/market-intelligence","/market-intelligence/buying-example","/market-intelligence/product-tour","/market-intelligence/faqs","/case-studies","/case-studies/the-dealership","/about","/book-demo","/contact","/guides",...dealerGuides.map(g=>`/guides/${g.slug}`)].map(path=>({url:`${siteUrl}${path==="/"?"":path}`}));
}
