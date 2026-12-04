"use client";

import { useEffect, useRef } from "react";
import { MessageCircle, ShieldCheck } from "lucide-react";
import { sampleVehicles, type DemoChoice } from "@/lib/demo-data";
import DemoVehicleCard, { SelectedVehicle, type DemoVehicle } from "./DemoVehicleCard";

export type ChatMessage = { role: "customer" | "assistant"; text: string; showVehicles?: boolean };

export default function ChatSimulation({ messages, vehicle, choices, onChoose }: { messages: ChatMessage[]; vehicle?: DemoVehicle; choices?: DemoChoice[]; onChoose: (choice: DemoChoice) => void }) {
  const transcriptRef = useRef<HTMLDivElement>(null);
  useEffect(() => { const panel = transcriptRef.current; if (panel) panel.scrollTop = panel.scrollHeight; }, [messages]);
  return <>
    <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#10171b] px-4 py-4 sm:px-6"><div className="flex items-center gap-3"><div aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#F5B800]/50 bg-[#F5B800]/10 text-sm font-black text-[#F5B800]">AI</div><div><h3 className="text-sm font-bold text-white sm:text-base">AutoSales<span className="text-[#F5B800]">AI</span> Assist</h3><p className="mt-1 flex items-center gap-1.5 text-[10px] text-white/55"><span className="h-1.5 w-1.5 rounded-full bg-[#F5B800]" aria-hidden="true" />Your digital showroom · guided preview</p></div></div><MessageCircle aria-hidden="true" size={20} className="hidden text-[#F5B800]/65 sm:block" /></div>
    {vehicle && <div className="border-b border-white/10 px-4 py-3 sm:px-6"><SelectedVehicle vehicle={vehicle} /></div>}
    <div ref={transcriptRef} role="region" aria-label="Example conversation history" tabIndex={0} className="max-h-[570px] min-h-[240px] space-y-5 overflow-y-auto overscroll-contain bg-[radial-gradient(ellipse_at_top_left,rgba(245,184,0,0.035),transparent_70%)] p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F5B800] sm:p-6">
      {messages.map((message,index) => <div key={index}><div className={`flex items-end gap-2 ${message.role === "customer" ? "justify-end" : "justify-start"}`}>{message.role === "assistant" && <span aria-hidden="true" className="mb-1 hidden h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#F5B800]/30 text-[8px] font-bold text-[#F5B800] sm:flex">AI</span>}<div className={`max-w-[92%] rounded-2xl px-4 py-3 text-[13px] leading-6 ${message.role === "customer" ? "rounded-br-sm border border-[#F5B800]/25 bg-[#F5B800]/10 text-white" : "rounded-bl-sm border border-white/[0.06] bg-[#161e22] text-white/85"}`}><span className={`mb-1 block text-[8px] font-semibold uppercase tracking-[0.14em] ${message.role === "customer" ? "text-[#F5B800]/70" : "text-white/40"}`}>{message.role === "customer" ? "You · sample buyer" : "AutoSalesAI Assist"}</span>{message.text}</div></div>{message.showVehicles && <div className="mt-4 grid gap-3 sm:grid-cols-2">{sampleVehicles.map(car => { const choice = choices?.find(c=>c.capture["Vehicle of interest"]?.startsWith(car.name)); return <DemoVehicleCard key={car.name} vehicle={car} onSelect={choice ? ()=>onChoose(choice) : undefined} />; })}</div>}</div>)}
    </div>
    <div className="flex items-center gap-2 border-t border-white/10 px-4 py-2.5 text-[9px] leading-4 text-white/40 sm:px-6"><ShieldCheck aria-hidden="true" size={12} className="shrink-0 text-[#F5B800]/60" />Illustrative conversation. Use the replies below to explore.</div>
  </>;
}
