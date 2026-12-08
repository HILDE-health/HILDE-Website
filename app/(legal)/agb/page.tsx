import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AGB und Haftungshinweise – HILDE",
};

/**
 * Redaktioneller Gesamtentwurf: AGB und Haftungshinweise für HILDE One.
 * Rechtliche Endprüfung vor Serieneinsatz empfohlen.
 */
export default function AgbPage() {
  return (
    <>
      <h1 className="font-display text-3xl text-ink">
        AGB und Haftungshinweise für HILDE One
      </h1>
      <p className="text-sm text-warm-500">Fassung vom 8. Dezember 2026</p>

      <p className="text-warm-600">
        Anbieterin ist die HILDE health GbR, Scherrichmühlweg 10, 88239 Wangen
        im Allgäu. Kontakt:{" "}
        <a
          className="underline underline-offset-2 hover:text-ink"
          href="mailto:info@hilde-health.com"
        >
          info@hilde-health.com
        </a>
        . Weitere Pflichtangaben stehen im{" "}
        <Link
          className="underline underline-offset-2 hover:text-ink"
          href="/impressum"
        >
          Impressum
        </Link>
        .
      </p>

      <h2 className="mt-4 font-display text-xl text-ink">1. Geltungsbereich</h2>
      <p className="text-warm-600">
        Diese AGB und Haftungshinweise gelten für die Nutzung der HILDE-Webapp
        und des Geräts HILDE One, soweit HILDE health GbR sie Ihnen überlässt
        oder freischaltet. Individuelle schriftliche Vereinbarungen (zum
        Beispiel Leih- oder Pilotvereinbarungen) gehen vor, soweit sie nicht
        gegen zwingendes Recht verstoßen. Mit der Nutzung bzw. einer
        Bestätigung in der Webapp erkennen Sie diese Fassung an. Die
        Bestätigung dokumentiert Annahme und Zeitpunkt; sie enthält keinen
        Verzicht auf gesetzliche Ansprüche.
      </p>

      <h2 className="mt-4 font-display text-xl text-ink">
        2. Prototypenhinweis
      </h2>
      <p className="text-warm-600">
        HILDE One und die zugehörige Webapp sind Prototypen bzw. befinden sich
        in Erprobung. Funktionen, Messgenauigkeit, Verfügbarkeit und
        Darstellung können sich ändern, zeitweise ausfallen oder unvollständig
        sein. Es handelt sich nicht um ein zugelassenes Medizinprodukt und
        nicht um ein fertiges Serienprodukt. Der Einsatz dient der Erprobung
        der Erfassung und Anzeige von Trinkmengen im Alltag sowie der
        Verbesserung von Gerät und Software.
      </p>

      <h2 className="mt-4 font-display text-xl text-ink">3. Nutzungsgrenzen</h2>
      <p className="text-warm-600">
        Die Nutzung ist auf die von HILDE freigegebenen Personen, Geräte,
        Gefäße und Zeiträume beschränkt. Nutzen Sie nur das überlassene bzw.
        freigeschaltete Gerät mit freigegebenem Zubehör und befolgen Sie die
        gerätespezifische Einweisung. Eine kommerzielle Weitergabe, Vermietung
        oder technische Veränderung ohne Zustimmung von HILDE ist nicht
        gestattet. Öffnen, verändern und reparieren Sie das Gerät nicht
        selbst.
      </p>

      <h2 className="mt-4 font-display text-xl text-ink">
        4. Sicherheitshinweise
      </h2>

      <h3 className="mt-2 font-display text-lg text-ink">
        4.1 Gerät und Webapp
      </h3>
      <p className="text-warm-600">
        Gerät und Webapp sind aufeinander abgestimmt. Nutzen Sie nur die von
        HILDE bereitgestellte bzw. freigegebene Webapp und halten Sie Gerät,
        Verbindung und Software im vorgesehenen Betriebszustand. Bei
        Sicherheitsproblemen kann HILDE den Einsatz unterbrechen, Funktionen
        einschränken oder das Gerät zurückrufen.
      </p>

      <h3 className="mt-2 font-display text-lg text-ink">
        4.2 Konto und Weitergabe
      </h3>
      <p className="text-warm-600">
        Ein Benutzerkonto wird nur von der dafür berechtigten Person genutzt.
        Zugangsdaten sind vertraulich zu behandeln. Eine Freigabe zur Bedienung
        der App ersetzt keine Befugnis, für andere Personen Vereinbarungen zu
        schließen oder Daten freizugeben. Das Gerät und Zugänge geben Sie nur
        nach der mit HILDE vereinbarten Übergabe weiter.
      </p>

      <h3 className="mt-2 font-display text-lg text-ink">
        4.3 Messungen und Erinnerungen
      </h3>
      <p className="text-warm-600">
        Messungen und Erinnerungen können fehlerhaft, verspätet oder
        unvollständig sein. Nachfüllen, Verschütten, ein verrutschtes Gefäß,
        schwacher Akku, unterbrochene Verbindung oder Bedienfehler können zu
        fehlenden oder falschen Einträgen führen. LED-Signale und Hinweise in
        der App können übersehen werden. Prüfen Sie auffällige Werte unabhängig
        von der App.
      </p>

      <h3 className="mt-2 font-display text-lg text-ink">
        4.4 Pflege und medizinische Grenzen
      </h3>
      <p className="text-warm-600">
        Verwenden Sie HILDE nicht für medizinische Überwachung, Diagnose,
        Behandlung, Notfälle, Trinkmengenbeschränkungen oder als alleinige
        Grundlage für Pflegeentscheidungen. Bestehende Trinkpläne, ärztliche
        und pflegerische Anweisungen sowie persönliche Kontrollen gelten
        weiter. Bei gesundheitlichen Beschwerden wenden Sie sich an fachkundige
        Stellen – nicht an die App.
      </p>

      <h3 className="mt-2 font-display text-lg text-ink">
        4.5 Befestigung und Gefäße
      </h3>
      <p className="text-warm-600">
        Stellen Sie das Gerät auf eine ebene, standsichere Fläche. Verwenden
        Sie nur freigegebene Gefäße und Zubehörteile. Prüfen Sie vor jedem
        Gebrauch den festen Sitz von Gefäß und Befestigung. Ein ungesichertes
        oder ungeeignetes Gefäß kann verrutschen, umfallen oder zu falschen
        Messungen führen.
      </p>

      <h3 className="mt-2 font-display text-lg text-ink">
        4.6 Heiße Flüssigkeiten
      </h3>
      <p className="text-warm-600">
        Verwenden Sie keine heißen Getränke oder heißen Flüssigkeiten mit dem
        Prototyp. Verbrühungs- und Materialschäden sind möglich. Halten Sie das
        Gerät von starker Hitze und offenem Feuer fern.
      </p>

      <h3 className="mt-2 font-display text-lg text-ink">
        4.7 Reinigung und Feuchtigkeit
      </h3>
      <p className="text-warm-600">
        Tauchen Sie das Gerät nicht ein und geben Sie es nicht in die
        Spülmaschine. Reinigen Sie nur nach der Einweisung und halten Sie
        Feuchtigkeit von Elektronik und Ladeanschluss fern. Bei Feuchtigkeit im
        Gerät nicht weiterverwenden und nicht laden.
      </p>

      <h3 className="mt-2 font-display text-lg text-ink">4.8 Laden und Akku</h3>
      <p className="text-warm-600">
        Verwenden Sie zum Laden nur das freigegebene Zubehör und geeignete
        Stromquellen. Laden Sie nicht bei Beschädigung, Feuchtigkeit,
        ungewöhnlicher Erwärmung, Geruch oder Verformung. Gerät und
        Ladezubehör von Kindern fernhalten.
      </p>

      <h3 className="mt-2 font-display text-lg text-ink">4.9 Schäden</h3>
      <p className="text-warm-600">
        Prüfen Sie Gerät, Gefäß, Befestigung und Kabel vor dem Einsatz auf
        Schäden. Bei Rissen, beschädigtem Kabel, Verformung oder sonstigen
        Auffälligkeiten das Gerät nicht weiter verwenden oder laden. Melden Sie
        Schäden an HILDE. Bei Rauch oder Feuer Abstand halten und den Notruf
        112 wählen.
      </p>

      <h3 className="mt-2 font-display text-lg text-ink">4.10 Störungen</h3>
      <p className="text-warm-600">
        Melden Sie Fehlfunktionen, ungewöhnliche Erwärmung, Geruch und
        Beinaheunfälle an HILDE. Verwenden Sie ein auffälliges Gerät erst nach
        Rücksprache weiter. Für notwendige Trink- oder Pflegedokumentation
        nutzen Sie weiterhin das dafür vereinbarte Verfahren unabhängig von
        HILDE.
      </p>

      <h3 className="mt-2 font-display text-lg text-ink">
        4.11 Rückgabe und Kontakt
      </h3>
      <p className="text-warm-600">
        Sie können die Nutzung jederzeit beenden. Stimmen Sie Rückgabe,
        Abholung oder Außerbetriebnahme mit HILDE ab. Kontakt:{" "}
        <a
          className="underline underline-offset-2 hover:text-ink"
          href="mailto:info@hilde-health.com"
        >
          info@hilde-health.com
        </a>
        .
      </p>

      <h2 className="mt-4 font-display text-xl text-ink">5. Haftung</h2>
      <p className="text-warm-600">
        Für die Haftung gelten die gesetzlichen Vorschriften. Soweit gesetzlich
        zulässig, haftet HILDE health GbR bei leichter Fahrlässigkeit nicht für
        Vermögensschäden, entgangenen Nutzen oder Schäden aus der Nutzung bzw.
        Nichtnutzung von Prototyp-Messungen und Erinnerungen.
      </p>
      <p className="text-warm-600">
        Unberührt bleiben insbesondere Ansprüche wegen Verletzung von Leben,
        Körper oder Gesundheit, wegen Vorsatz oder grober Fahrlässigkeit sowie
        zwingende Ansprüche aus dem Produkthaftungsgesetz und sonstige
        zwingende Rechte. Nichts in diesen AGB schließt diese Ansprüche aus
        oder beschränkt sie unzulässig.
      </p>

      <h2 className="mt-4 font-display text-xl text-ink">6. Datenschutz</h2>
      <p className="text-warm-600">
        Hinweise zur Verarbeitung personenbezogener Daten stehen gesondert in
        der{" "}
        <Link
          className="underline underline-offset-2 hover:text-ink"
          href="/datenschutz"
        >
          Datenschutzerklärung
        </Link>
        . Datenfreigaben für Dritte erfolgen gesondert und sind nicht Gegenstand
        dieses Textes.
      </p>

      <h2 className="mt-4 font-display text-xl text-ink">
        7. Änderungen und Schlussbestimmungen
      </h2>
      <p className="text-warm-600">
        HILDE kann diese Fassung anpassen, wenn Funktionen, Sicherheit oder
        rechtliche Anforderungen es erfordern. Die jeweils veröffentlichte
        Fassung unter{" "}
        <Link
          className="underline underline-offset-2 hover:text-ink"
          href="/agb"
        >
          /agb
        </Link>{" "}
        gilt für die weitere Nutzung. Es gilt das Recht der Bundesrepublik
        Deutschland. Zwingende Verbraucherschutzvorschriften am Wohnsitz bleiben
        unberührt. Sollte eine Regelung unwirksam sein, bleibt der übrige Text
        wirksam.
      </p>
    </>
  );
}
