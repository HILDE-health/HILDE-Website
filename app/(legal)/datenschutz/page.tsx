import type { Metadata } from "next";

export const metadata: Metadata = { title: "Datenschutz – HILDE" };

/* Nur belegte Dienste. Anbieterverträge, Drittlandtransfers und
   Löschfristen sind nicht belegt und werden hier nicht behauptet.
   Shop, PayPal, Newsletter und Kontaktformular sind nicht aktiv. */
export default function DatenschutzPage() {
  return (
    <>
      <h1 className="font-display text-3xl text-ink">Datenschutzerklärung</h1>
      <p className="text-warm-600">
        Dieser Text beschreibt die Dienste, die im aktuellen Quellstand belegt
        sind. Vertretung, Verträge mit Anbietern, Datenübermittlungen und
        Löschfristen sind teilweise offen und werden hier nicht als geklärt
        dargestellt.
      </p>

      <h2 className="font-display text-xl text-ink">Verantwortlich</h2>
      <p className="text-warm-600">
        HILDE health GbR
        <br />
        Scherrichmühlweg 10
        <br />
        88239 Wangen im Allgäu
        <br />
        E-Mail:{" "}
        <a
          href="mailto:info@hilde-health.com"
          className="underline underline-offset-2 hover:text-ink"
        >
          info@hilde-health.com
        </a>
      </p>

      <h2 className="font-display text-xl text-ink">Website</h2>
      <p className="text-warm-600">
        Diese Website ist eine Next.js-Seite. Im Quellcode ist kein
        Kontaktformular, kein Newsletter, kein Shop und kein Zahlungsdienst
        angebunden. Besucher können darüber keine Nachricht absenden. Der
        konkrete Hosting-Anbieter des öffentlichen Angebots, ein Vertrag zur
        Auftragsverarbeitung, der Ort der Verarbeitung und die Löschfrist für
        Server-Protokolle sind im Projektstand nicht belegt.
      </p>
      <p className="text-warm-600">
        Die Schrift Inter wird beim Erzeugen der Seite eingebunden. Die Seite
        lädt im Quellstand kein YouTube, keine Analysewerkzeuge und keine
        Schrift zur Laufzeit von einem weiteren Dienst nach.
      </p>

      <h2 className="font-display text-xl text-ink">HILDE-App</h2>
      <p className="text-warm-600">
        Die App ist von dieser Website getrennt. Im App-Quellstand sind belegt:
      </p>
      <ul className="list-disc space-y-2 pl-5 text-warm-600">
        <li>Firebase Authentication für E-Mail und Anmeldung.</li>
        <li>
          Firebase Realtime Database für erkannte Trinkereignisse und
          Gerätedaten, die in der App angezeigt werden.
        </li>
        <li>
          Lokale Einstellungen auf dem Gerät, darunter Erinnerungen und
          Tagesziel.
        </li>
        <li>Bluetooth für die Verbindung mit dem HILDE-Gerät.</li>
      </ul>
      <p className="text-warm-600">
        HILDE erfasst und visualisiert erkannte Trinkereignisse. Die App gibt
        damit keine medizinische Bewertung und keine Handlungsempfehlung.
      </p>
      <p className="text-warm-600">
        Nicht als aktiv beschrieben, weil sie im aktuellen Quellstand nicht
        angebunden sind: Newsletter, Online-Shop, PayPal und Push-Nachrichten.
        Ob Firebase Analytics, Cloud Firestore oder Cloud Functions im
        Betrieb Daten verarbeiten, ist hier nicht belegt. Ebenso offen sind der
        Auftragsverarbeitungsvertrag, eine Übermittlung in Drittländer und die
        Löschfristen für Konto-, Trink- und Gerätedaten.
      </p>

      <h2 className="font-display text-xl text-ink">Ihre Rechte</h2>
      <p className="text-warm-600">
        Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung
        der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie ein
        Beschwerderecht bei einer Aufsichtsbehörde. Anfragen richten Sie bitte
        an die oben genannte E-Mail-Adresse.
      </p>
    </>
  );
}
