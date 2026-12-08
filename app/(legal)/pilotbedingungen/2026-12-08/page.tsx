import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pilotbedingungen und Sicherheitshinweise – HILDE",
  robots: { index: false },
};

export default function PilotbedingungenPage() {
  return (
    <>
      <h1 className="font-display text-3xl text-ink">
        Pilotbedingungen und Sicherheitshinweise
      </h1>
      <p>HILDE One · Fassung vom 8. Dezember 2026</p>
      <p>
        Anbieterin ist die HILDE health GbR, Scherrichmühlweg 10, 88239
        Wangen im Allgäu. Kontakt:{" "}
        <a className="underline" href="mailto:info@hilde-health.com">
          info@hilde-health.com
        </a>.
      </p>

      <h2 className="mt-4 font-display text-xl text-ink">Teilnahme am Pilotbetrieb</h2>
      <p>
        Diese Bedingungen gelten für die Webapp und das überlassene
        HILDE-One-Testgerät im vereinbarten Pilotbetrieb. Die Teilnahme ist
        freiwillig und auf den vereinbarten Testzeitraum sowie die dafür
        freigegebenen Personen und Geräte beschränkt. Individuelle
        Pilot- und Leihvereinbarungen gehen vor. Ein Benutzerkonto wird nur
        von der dafür berechtigten Person genutzt. Eine Freigabe zur
        Bedienung der App ersetzt keine Befugnis, für andere Personen
        Vereinbarungen zu schließen oder Daten freizugeben.
      </p>

      <h2 className="mt-4 font-display text-xl text-ink">Zweck und Grenzen</h2>
      <p>
        HILDE One ist ein Prototyp zur Erprobung der Erfassung und Anzeige von
        Trinkmengen im Alltag. Messungen und Erinnerungen können fehlerhaft,
        verspätet oder unvollständig sein. Zum Beispiel können Nachfüllen,
        Verschütten, ein verrutschtes Gefäß, schwacher Akku oder eine
        unterbrochene Verbindung zu fehlenden oder falschen Einträgen führen.
        LED-Signale können übersehen werden.
      </p>
      <p>
        Der Pilot ist für die Alltagsnutzung vorgesehen. Verwenden Sie HILDE
        nicht für medizinische Überwachung, Diagnose, Behandlung, Notfälle,
        Trinkmengenbeschränkungen oder als alleinige Grundlage für
        Pflegeentscheidungen. Bestehende Trinkpläne, Anweisungen und
        persönliche Kontrollen gelten weiter. Prüfen Sie auffällige Werte
        unabhängig von der App.
      </p>

      <h2 className="mt-4 font-display text-xl text-ink">Sichere Nutzung</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          Nutzen Sie nur das überlassene Testgerät mit den dafür freigegebenen
          Gefäßen und Zubehörteilen. Befolgen Sie die gerätespezifische
          Einweisung. Stellen Sie das Gerät auf eine ebene, standsichere
          Fläche und prüfen Sie vor dem Gebrauch den festen Sitz des Gefäßes.
          Verwenden Sie keine heißen Getränke mit dem Prototyp.
        </li>
        <li>
          Halten Sie das Gerät von Wasser, starker Hitze und offenem Feuer
          fern. Tauchen Sie es nicht ein und geben Sie es nicht in die
          Spülmaschine. Verwenden Sie zum Laden nur das freigegebene Zubehör.
          Gerät und Zubehör von Kindern fernhalten.
        </li>
        <li>
          Prüfen Sie Gerät, Gefäß und Befestigung vor dem Einsatz auf Schäden.
          Verwenden oder laden Sie das Gerät bei Feuchtigkeit im Gerät,
          ungewöhnlicher Erwärmung, Geruch, Verformung, Rissen oder
          beschädigtem Kabel nicht weiter. Bei Rauch oder Feuer Abstand halten
          und den Notruf 112 wählen.
        </li>
        <li>
          Öffnen, verändern und reparieren Sie das Testgerät nicht selbst.
          Melden Sie Schäden, Fehlfunktionen und Beinaheunfälle an HILDE.
          Verwenden Sie ein auffälliges Gerät erst nach Rücksprache weiter.
          Geben Sie es nur nach der im Pilot vereinbarten Übergabe weiter.
        </li>
      </ul>

      <h2 className="mt-4 font-display text-xl text-ink">Testbetrieb und Rückgabe</h2>
      <p>
        Funktionen und Verfügbarkeit können sich während des Tests ändern.
        Bei Sicherheitsproblemen kann HILDE den Einsatz unterbrechen oder
        das Gerät zurückrufen. Sie können die Teilnahme jederzeit beenden
        und die Rückgabe mit der Ansprechperson des Piloten abstimmen.
        Verwenden Sie für notwendige Aufzeichnungen weiterhin das dafür
        vereinbarte Verfahren.
      </p>

      <h2 className="mt-4 font-display text-xl text-ink">Haftung und Datenschutz</h2>
      <p>
        Für die Haftung gelten die gesetzlichen Vorschriften. Insbesondere
        bleiben Ansprüche wegen Verletzung von Leben, Körper oder Gesundheit,
        wegen Vorsatz oder grober Fahrlässigkeit sowie zwingende Ansprüche
        aus Produkthaftung und sonstige zwingende Rechte unberührt.
        Die Bestätigung in der Webapp dokumentiert die Annahme dieser
        Fassung. Sie enthält keinen Verzicht auf gesetzliche Ansprüche.
      </p>
      <p>
        Die Webapp speichert die bestätigte Fassung und den Zeitpunkt der
        Bestätigung beim Benutzerkonto. Informationen zur Verarbeitung
        personenbezogener Daten stehen in der{" "}
        <Link className="underline" href="/datenschutz">Datenschutzerklärung</Link>.
        Datenfreigaben für Dritte erfolgen gesondert.
      </p>
    </>
  );
}
