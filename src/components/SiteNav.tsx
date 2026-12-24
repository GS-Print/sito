import Link from "next/link";
import { BASE } from "@/lib/base";

type Pagina = "home" | "macchine" | "notizie" | "preventivatore";
const VOCI: { id: Pagina; href: string; testo: string }[] = [
  { id: "home", href: "/", testo: "Home" },
  { id: "macchine", href: "/macchine/", testo: "Macchine" },
  { id: "notizie", href: "/notizie/", testo: "Notizie" },
  { id: "preventivatore", href: "/preventivatore/", testo: "Preventivatore" },
];

/** Barra sempre visibile: le pagine e il pulsante per la richiesta di preventivo.
    Home e macchine sono pagine in public/, fuori da Next: ci si arriva con <a>, non con <Link>. */
export function SiteNav({ active }: { active: Pagina }) {
  return (
    <nav className="nav" aria-label="Menu principale">
      <div className="nav-inner">
        <a href={`${BASE}/`} className="brand" id="nav-brand-logo" aria-label="GS Print, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}/assets/lockup-michroma-putty.png`} alt="GS Print" style={{ height: "64px", width: "auto", display: "block" }} />
        </a>
        <div className="nav-links">
          {VOCI.map((v) => v.href === "/" || v.id === "macchine" ? (
            <a key={v.id} href={`${BASE}${v.href}`} className="nav-link">{v.testo}</a>
          ) : (
            <Link key={v.id} href={v.href} className={`nav-link${v.id === active ? " active" : ""}`} aria-current={v.id === active ? "page" : undefined}>{v.testo}</Link>
          ))}
        </div>
        <Link href="/preventivatore/#richiesta" className="btn-primary nav-cta" id="nav-cta">Chiedi un preventivo</Link>
      </div>
    </nav>
  );
}
