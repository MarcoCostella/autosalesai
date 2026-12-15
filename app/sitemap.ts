import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { dealerGuides } from "@/lib/dealer-guides";
export default function sitemap():MetadataRoute.Sitemap {
 return ["/","/platform-overview","/pricing","/how-it-works","/faqs","/ai-sales-assistant","/ai-sales-assistant/dealer-platform","/market-intelligence","/market-intelligence/buying-example","/market-intelligence/product-tour","/market-intelligence/faqs","/case-studies","/case-studies/the-dealership","/about","/about/our-mission","/about/our-principles","/about/our-products","/about/platform-vision","/about/how-we-work","/book-demo","/contact","/guides",...dealerGuides.map(g=>`/guides/${g.slug}`)].map(path=>({url:`${siteUrl}${path==="/"?"":path}`}));
}
