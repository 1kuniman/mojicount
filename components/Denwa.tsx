import Link from "next/link";
import { D_ITEMS, dPath } from "@/lib/denwa";

/** 電話占いの手引きの頁への案内 */
export function DenwaCards({ current }: { current?: string }) {
  return (
    <ul className="cards">
      {D_ITEMS.map((it) => (
        <li key={it.slug}>
          <Link href={dPath(it)} aria-current={it.slug === current ? "page" : undefined}>
            <span className="th blank" aria-hidden="true">{it.mark}</span>
            <b>{it.label}</b>
            <small>{it.sub}</small>
          </Link>
        </li>
      ))}
    </ul>
  );
}
