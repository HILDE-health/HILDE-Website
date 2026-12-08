import type { Metadata } from "next";

export const metadata: Metadata = { title: "Impressum – HILDE" };

/* Pflichtangaben nach § 5 DDG; Vertretung/Register/USt-IdNr. bei Bedarf ergänzen. */
export default function ImpressumPage() {
  return (
    <>
      <h1 className="font-display text-3xl text-ink">Impressum</h1>
      <h2 className="font-display text-xl text-ink">Angaben gemäß § 5 DDG</h2>
      <p className="text-warm-600">
        HILDE health GbR
        <br />
        Scherrichmühlweg 10
        <br />
        88239 Wangen im Allgäu
      </p>
      <h2 className="font-display text-xl text-ink">Kontakt</h2>
      <p className="text-warm-600">
        E-Mail:{" "}
        <a
          className="underline underline-offset-2 hover:text-ink"
          href="mailto:info@hilde-health.com"
        >
          info@hilde-health.com
        </a>
      </p>
    </>
  );
}
