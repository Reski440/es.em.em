import Link from "next/link";
import { formatIDR, type Service } from "@/lib/pricing";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900 p-4">
      <div className="flex items-start justify-between gap-2">
        <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-400">
          {service.platform}
        </span>
        {service.refill && (
          <span className="rounded-full bg-sky-500/10 px-2.5 py-1 text-[11px] font-semibold text-sky-400">
            Refill
          </span>
        )}
      </div>
      <h3 className="mt-3 text-sm font-semibold leading-snug text-zinc-100">
        {service.name}
      </h3>
      <p className="mt-1 text-xs text-zinc-500">
        Min {Number(service.min).toLocaleString("id-ID")} – Max{" "}
        {Number(service.max).toLocaleString("id-ID")}
      </p>
      <div className="mt-auto flex items-end justify-between pt-4">
        <div>
          <p className="text-lg font-bold text-emerald-400">
            {formatIDR(service.sellingPricePer1000)}
          </p>
          <p className="text-[11px] text-zinc-500">per 1.000</p>
        </div>
        <Link
          href={`/order?service=${service.service}`}
          className="rounded-lg bg-emerald-500 px-3.5 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
        >
          Pesan
        </Link>
      </div>
    </article>
  );
}
