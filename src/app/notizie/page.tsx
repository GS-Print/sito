import type { Metadata } from "next";
import { Notizie } from "@/components/Notizie";
import { ScrollFX } from "@/components/ScrollFX";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

export const metadata: Metadata = {
  title: "Notizie dal lab",
  description: "Nuove macchine, materiali, prove e consigli dal laboratorio GS Print di Santa Giustina in Colle (PD).",
};

export default function Page() {
  return (
    <>
      <SiteNav active="notizie" />
      <ScrollFX />
      <div className="app pagina">
        <div style={{ paddingTop: "56px" }}><Notizie num="01" /></div>
        <SiteFooter />
      </div>
    </>
  );
}
