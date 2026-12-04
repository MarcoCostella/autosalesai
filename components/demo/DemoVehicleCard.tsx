import Image from "next/image";
import { ArrowUpRight, Gauge, Settings2 } from "lucide-react";
import { sampleVehicles } from "@/lib/demo-data";

export type DemoVehicle = (typeof sampleVehicles)[number];

export function SelectedVehicle({ vehicle }: { vehicle: DemoVehicle }) {
  return <div className="flex items-center gap-3 rounded-xl border border-[#F5B800]/20 bg-[#F5B800]/[0.04] p-3"><div className="relative h-[64px] w-[94px] shrink-0 overflow-hidden rounded-lg bg-white/5"><Image src={vehicle.image} alt={vehicle.name} fill sizes="94px" className="object-cover" /></div><div className="min-w-0"><p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#F5B800]">Vehicle of interest</p><p className="mt-1 text-sm font-bold text-white">{vehicle.name}</p><p className="mt-1 text-xs text-white/65">{vehicle.price} <span className="text-white/35">· sample stock</span></p></div></div>;
}

export default function DemoVehicleCard({ vehicle, onSelect }: { vehicle: DemoVehicle; onSelect?: () => void }) {
  const parts = vehicle.details.split(" · ");
  return <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#10171b]">
    <div className="relative aspect-[16/10] overflow-hidden bg-white/5"><Image src={vehicle.image} alt={`${vehicle.name}, example automatic SUV`} fill sizes="(min-width:1024px) 310px, (min-width:640px) 40vw, 85vw" className="object-cover" /><span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/75 px-2.5 py-1 text-[9px] font-semibold text-white">Sample stock</span><div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#10171b] to-transparent" /></div>
    <div className="flex flex-1 flex-col px-4 pb-4"><div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1"><h4 className="text-[15px] font-bold tracking-tight text-white">{vehicle.name}</h4><p className="text-base font-bold text-[#F5B800]">{vehicle.price}</p></div><p className="mt-2 text-[11px] leading-5 text-white/60">{parts[0]} · {parts[1]}</p><div className="my-3 flex flex-wrap gap-x-3 gap-y-2 border-y border-white/10 py-2.5 text-[10px] text-white/65"><span className="flex items-center gap-1.5"><Gauge aria-hidden="true" size={12} className="text-[#F5B800]/80" />{parts[2]}</span><span className="flex items-center gap-1.5"><Settings2 aria-hidden="true" size={12} className="text-[#F5B800]/80" />Automatic</span></div>{onSelect && <button type="button" onClick={onSelect} aria-label={`Explore the ${vehicle.name}`} className="mt-auto flex min-h-11 w-full items-center justify-between gap-2 rounded-lg border border-[#F5B800]/50 bg-[#F5B800]/5 px-3 py-2 text-[11px] font-bold text-[#F5B800] transition hover:bg-[#F5B800]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B800]">Explore this car<ArrowUpRight aria-hidden="true" size={15} /></button>}</div>
  </article>;
}
