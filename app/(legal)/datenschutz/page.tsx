import type { Metadata } from "next";

export const metadata: Metadata = { title: "Datenschutz – HILDE" };

/**
 * Redaktionelle Grundlage: ausführliche Datenschutzerklärung Stand 21.07.2025
 * (Notion Document Hub). Abgleich mit aktuellem Website- und App-Quellstand.
 * Inaktive Dienste und ungeklärte Angaben sind nicht als Tatsache behauptet.
 */
export default function DatenschutzPage() {
  return (
    <>
      <h1 className="font-display text-3xl text-ink">Datenschutzerklärung</h1>
      <p className="text-sm text-warm-500">Stand: 6. Dezember 2026</p>

      <p className="text-warm-600">
        Die folgenden Hinweise erläutern, welche personenbezogenen Daten bei
        Nutzung der Website{" "}
        <a
          href="https://hilde-health.com"
          className="underline underline-offset-2 hover:text-ink"
        >
          hilde-health.com
        </a>{" "}
        und der HILDE-App verarbeitet werden und welche Rechte Sie haben.
        Personenbezogene Daten sind alle Daten, mit denen Sie persönlich
        identifiziert werden können.
      </p>

      <h2 className="font-display text-xl text-ink">
        1. Hinweis zur verantwortlichen Stelle
      </h2>
      <p className="text-warm-600">
        Verantwortliche Stelle für die Datenverarbeitung auf dieser Website und
        in der HILDE-App ist:
      </p>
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
      <p className="text-warm-600">
        Verantwortliche Stelle ist die natürliche oder juristische Person, die
        allein oder gemeinsam mit anderen über die Zwecke und Mittel der
        Verarbeitung von personenbezogenen Daten entscheidet.
      </p>

      <h2 className="font-display text-xl text-ink">2. Hosting der Website</h2>
      <p className="text-warm-600">
        Wir hosten die Inhalte unserer Website über Firebase App Hosting.
        Anbieter ist Google Ireland Limited, Gordon House, Barrow Street, Dublin
        4, Irland. Beim Besuch der Website werden Ihre Anfragen auf der
        Infrastruktur von Google verarbeitet. Dabei können personenbezogene
        Daten auch an verbundene Unternehmen von Google in Drittländern,
        insbesondere den USA, übermittelt werden.
      </p>
      <p className="text-warm-600">
        Die Nutzung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Wir
        haben ein berechtigtes Interesse an einer zuverlässigen und sicheren
        Darstellung unserer Website. Sofern eine Einwilligung abgefragt wurde,
        erfolgt die Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO
        und § 25 Abs. 1 TDDDG; die Einwilligung ist jederzeit widerrufbar.
      </p>
      <p className="text-warm-600">
        Weitere Informationen zum Datenschutz bei Google finden Sie unter{" "}
        <a
          href="https://policies.google.com/privacy?hl=de"
          className="underline underline-offset-2 hover:text-ink"
          rel="noopener noreferrer"
          target="_blank"
        >
          https://policies.google.com/privacy
        </a>
        .
      </p>

      <h2 className="font-display text-xl text-ink">
        3. Allgemeine Hinweise und Pflichtinformationen
      </h2>
      <h3 className="font-display text-lg text-ink">Datenschutz</h3>
      <p className="text-warm-600">
        Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend
        den gesetzlichen Datenschutzvorschriften sowie dieser
        Datenschutzerklärung. Die Datenübertragung im Internet kann
        Sicherheitslücken aufweisen; ein lückenloser Schutz vor dem Zugriff
        Dritter ist nicht möglich.
      </p>

      <h3 className="font-display text-lg text-ink">Speicherdauer</h3>
      <p className="text-warm-600">
        Soweit in dieser Datenschutzerklärung keine speziellere Speicherdauer
        genannt wird, verbleiben Ihre personenbezogenen Daten bei uns, bis der
        Zweck für die Datenverarbeitung entfällt. Wenn Sie ein berechtigtes
        Löschersuchen geltend machen oder eine Einwilligung widerrufen, werden
        Ihre Daten gelöscht, sofern keine anderen rechtlich zulässigen Gründe
        für die Speicherung bestehen (z.&nbsp;B. steuer- oder handelsrechtliche
        Aufbewahrungsfristen); im letztgenannten Fall erfolgt die Löschung nach
        Fortfall dieser Gründe.
      </p>

      <h3 className="font-display text-lg text-ink">
        Allgemeine Hinweise zu den Rechtsgrundlagen
      </h3>
      <p className="text-warm-600">
        Sofern Sie in die Datenverarbeitung eingewilligt haben, verarbeiten wir
        Ihre personenbezogenen Daten auf Grundlage von Art. 6 Abs. 1 lit. a
        DSGVO bzw. Art. 9 Abs. 2 lit. a DSGVO, sofern besondere Kategorien
        personenbezogener Daten nach Art. 9 Abs. 1 DSGVO verarbeitet werden. Die
        Einwilligung ist jederzeit widerrufbar. Sind Ihre Daten zur
        Vertragserfüllung oder zur Durchführung vorvertraglicher Maßnahmen
        erforderlich, verarbeiten wir sie auf Grundlage von Art. 6 Abs. 1 lit. b
        DSGVO. Zur Erfüllung einer rechtlichen Verpflichtung stützen wir uns auf
        Art. 6 Abs. 1 lit. c DSGVO. Die Verarbeitung kann ferner auf Grundlage
        unseres berechtigten Interesses nach Art. 6 Abs. 1 lit. f DSGVO erfolgen.
        Die jeweils einschlägige Rechtsgrundlage wird in den folgenden
        Abschnitten genannt, soweit erforderlich.
      </p>

      <h3 className="font-display text-lg text-ink">
        Widerruf Ihrer Einwilligung
      </h3>
      <p className="text-warm-600">
        Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen
        Einwilligung möglich. Sie können eine bereits erteilte Einwilligung
        jederzeit widerrufen. Die Rechtmäßigkeit der bis zum Widerruf erfolgten
        Datenverarbeitung bleibt vom Widerruf unberührt.
      </p>

      <h3 className="font-display text-lg text-ink">
        Widerspruchsrecht (Art. 21 DSGVO)
      </h3>
      <p className="text-warm-600 uppercase tracking-wide">
        Wenn die Datenverarbeitung auf Grundlage von Art. 6 Abs. 1 lit. e oder f
        DSGVO erfolgt, haben Sie jederzeit das Recht, aus Gründen, die sich aus
        Ihrer besonderen Situation ergeben, gegen die Verarbeitung Ihrer
        personenbezogenen Daten Widerspruch einzulegen; dies gilt auch für ein
        auf diese Bestimmungen gestütztes Profiling. Wenn Sie Widerspruch
        einlegen, werden wir Ihre betroffenen personenbezogenen Daten nicht mehr
        verarbeiten, es sei denn, wir können zwingende schutzwürdige Gründe für
        die Verarbeitung nachweisen, die Ihre Interessen, Rechte und Freiheiten
        überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung
        oder Verteidigung von Rechtsansprüchen (Widerspruch nach Art. 21 Abs. 1
        DSGVO).
      </p>
      <p className="text-warm-600 uppercase tracking-wide">
        Werden Ihre personenbezogenen Daten verarbeitet, um Direktwerbung zu
        betreiben, so haben Sie das Recht, jederzeit Widerspruch gegen die
        Verarbeitung Sie betreffender personenbezogener Daten zum Zwecke
        derartiger Werbung einzulegen. Wenn Sie widersprechen, werden Ihre
        personenbezogenen Daten anschließend nicht mehr zum Zwecke der
        Direktwerbung verwendet (Widerspruch nach Art. 21 Abs. 2 DSGVO).
      </p>

      <h3 className="font-display text-lg text-ink">
        Beschwerderecht bei der zuständigen Aufsichtsbehörde
      </h3>
      <p className="text-warm-600">
        Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein
        Beschwerderecht bei einer Aufsichtsbehörde zu, insbesondere in dem
        Mitgliedstaat ihres gewöhnlichen Aufenthalts, ihres Arbeitsplatzes oder
        des Orts des mutmaßlichen Verstoßes. Das Beschwerderecht besteht
        unbeschadet anderweitiger verwaltungsrechtlicher oder gerichtlicher
        Rechtsbehelfe.
      </p>

      <h3 className="font-display text-lg text-ink">
        Recht auf Datenübertragbarkeit
      </h3>
      <p className="text-warm-600">
        Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung
        oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder
        an einen Dritten in einem gängigen, maschinenlesbaren Format aushändigen
        zu lassen. Sofern Sie die direkte Übertragung der Daten an einen anderen
        Verantwortlichen verlangen, erfolgt dies nur, soweit es technisch
        machbar ist.
      </p>

      <h3 className="font-display text-lg text-ink">
        Auskunft, Berichtigung und Löschung
      </h3>
      <p className="text-warm-600">
        Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit
        das Recht auf unentgeltliche Auskunft über Ihre gespeicherten
        personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der
        Datenverarbeitung und ggf. ein Recht auf Berichtigung oder Löschung
        dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema
        personenbezogene Daten können Sie sich jederzeit an uns wenden.
      </p>

      <h3 className="font-display text-lg text-ink">
        Recht auf Einschränkung der Verarbeitung
      </h3>
      <p className="text-warm-600">
        Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer
        personenbezogenen Daten zu verlangen. Hierzu können Sie sich jederzeit
        an uns wenden. Das Recht besteht insbesondere, wenn Sie die Richtigkeit
        der Daten bestreiten, die Verarbeitung unrechtmäßig ist, Sie die Daten
        zur Geltendmachung von Rechtsansprüchen benötigen oder Sie Widerspruch
        nach Art. 21 Abs. 1 DSGVO eingelegt haben und noch nicht feststeht,
        wessen Interessen überwiegen.
      </p>

      <h3 className="font-display text-lg text-ink">
        SSL- bzw. TLS-Verschlüsselung
      </h3>
      <p className="text-warm-600">
        Diese Website und die HILDE-App verwenden aus Sicherheitsgründen eine
        SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen
        Sie daran, dass die Adresszeile des Browsers von „http://“ auf
        „https://“ wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.
      </p>

      <h3 className="font-display text-lg text-ink">
        Widerspruch gegen Werbe-E-Mails
      </h3>
      <p className="text-warm-600">
        Der Nutzung von im Rahmen der Impressumspflicht veröffentlichten
        Kontaktdaten zur Übersendung von nicht ausdrücklich angeforderter
        Werbung und Informationsmaterialien wird hiermit widersprochen. Die
        Betreiber der Seiten behalten sich ausdrücklich rechtliche Schritte im
        Falle der unverlangten Zusendung von Werbeinformationen vor.
      </p>

      <h2 className="font-display text-xl text-ink">
        4. Datenerfassung auf dieser Website
      </h2>
      <h3 className="font-display text-lg text-ink">Server-Log-Dateien</h3>
      <p className="text-warm-600">
        Der Hosting-Anbieter der Seiten erhebt und speichert automatisch
        Informationen in sogenannten Server-Log-Dateien, die Ihr Browser
        automatisch übermittelt. Dazu können gehören: Browsertyp und
        -version, verwendetes Betriebssystem, Referrer-URL, Hostname des
        zugreifenden Rechners, Uhrzeit der Serveranfrage und IP-Adresse. Eine
        Zusammenführung dieser Daten mit anderen Datenquellen wird von uns nicht
        vorgenommen. Die Erfassung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f
        DSGVO. Wir haben ein berechtigtes Interesse an der technisch
        fehlerfreien Darstellung und Optimierung der Website.
      </p>

      <h3 className="font-display text-lg text-ink">
        Anfrage per E-Mail
      </h3>
      <p className="text-warm-600">
        Wenn Sie uns per E-Mail kontaktieren, wird Ihre Anfrage inklusive der
        daraus hervorgehenden personenbezogenen Daten (z.&nbsp;B. Name,
        E-Mail-Adresse, Inhalt der Anfrage) zum Zwecke der Bearbeitung Ihres
        Anliegens bei uns gespeichert und verarbeitet. Diese Daten geben wir
        nicht ohne Ihre Einwilligung weiter.
      </p>
      <p className="text-warm-600">
        Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO,
        sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder
        zur Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen
        übrigen Fällen beruht die Verarbeitung auf unserem berechtigten
        Interesse an der effektiven Bearbeitung der an uns gerichteten Anfragen
        (Art. 6 Abs. 1 lit. f DSGVO) oder auf Ihrer Einwilligung (Art. 6 Abs. 1
        lit. a DSGVO), sofern diese abgefragt wurde; die Einwilligung ist
        jederzeit widerrufbar.
      </p>
      <p className="text-warm-600">
        Die von Ihnen übersandten Daten verbleiben bei uns, bis Sie uns zur
        Löschung auffordern, Ihre Einwilligung widerrufen oder der Zweck für die
        Datenspeicherung entfällt (z.&nbsp;B. nach abgeschlossener Bearbeitung
        Ihres Anliegens). Zwingende gesetzliche Bestimmungen – insbesondere
        Aufbewahrungsfristen – bleiben unberührt.
      </p>
      <p className="text-warm-600">
        Auf der Website dargestellte Kontakt- oder Newsletter-Formulare sind
        derzeit nicht an einen Versand- oder Speicherdienst angebunden. Über
        diese Formulare werden keine Anfragen an uns übermittelt und keine
        Newsletter-Abonnements gespeichert. YouTube-Einbindungen, ein Online-Shop
        und Zahlungsdienste (z.&nbsp;B. PayPal) sind auf dieser Website nicht
        aktiv.
      </p>
      <p className="text-warm-600">
        Die Schrift Inter wird beim Erzeugen der Website eingebunden
        (selbstgehostet über das Build-System). Beim Aufruf der Seite wird keine
        Schrift zur Laufzeit von einem weiteren Schriftdienst nachgeladen.
      </p>

      <h2 className="font-display text-xl text-ink">
        5. Datenverarbeitung in der HILDE-App
      </h2>
      <p className="text-warm-600">
        Die HILDE-App ist von dieser Website getrennt. Sie dient der Erfassung
        und Anzeige erkannter Trinkereignisse im Zusammenhang mit dem
        HILDE-Gerät. Die App gibt keine medizinische Bewertung und keine
        Handlungsempfehlung.
      </p>

      <h3 className="font-display text-lg text-ink">
        5.1 Trink- und Gerätedaten
      </h3>
      <p className="text-warm-600">Verarbeitet werden insbesondere:</p>
      <ul className="list-disc space-y-2 pl-5 text-warm-600">
        <li>Trinkmenge (ml) und Zeitpunkte erkannter oder manuell erfasster Ereignisse</li>
        <li>Gerätebezogene Angaben wie Geräte-ID, Verbindungs- und Statusdaten</li>
        <li>lokale Einstellungen auf dem Endgerät, darunter Erinnerungen und Tagesziel</li>
      </ul>
      <p className="text-warm-600">
        Zweck ist die Kopplung des Geräts, die Synchronisierung sowie die
        Speicherung und Anzeige individueller Trinkstatistiken. Rechtsgrundlagen
        sind Art. 6 Abs. 1 lit. b DSGVO (Vertrag bzw. vorvertragliche Maßnahmen)
        sowie – soweit besondere Kategorien personenbezogener Daten betroffen
        sind – Art. 9 Abs. 2 lit. a DSGVO (Einwilligung). Für technische
        Stabilität und Fehleranalyse kann Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
        Interesse) hinzutreten.
      </p>
      <p className="text-warm-600">
        Ohne die für die App erforderlichen Kontodaten und Trinkdaten ist eine
        personalisierte Nutzung nicht möglich.
      </p>

      <h3 className="font-display text-lg text-ink">
        5.2 Registrierung und Login
      </h3>
      <p className="text-warm-600">
        Für die Nutzung der App ist eine Registrierung mit E-Mail-Adresse und
        Passwort erforderlich. Verarbeitet werden insbesondere E-Mail-Adresse
        und Authentifizierungsdaten. Rechtsgrundlage: Art. 6 Abs. 1 lit. b
        DSGVO. Die Authentifizierung erfolgt über Firebase Authentication
        (Google Ireland Limited).
      </p>

      <h3 className="font-display text-lg text-ink">
        5.3 App-Hosting und Backend (Firebase)
      </h3>
      <p className="text-warm-600">
        Wir verwenden Google Firebase (Google Ireland Limited, Gordon House,
        Barrow Street, Dublin 4, Irland) für:
      </p>
      <ul className="list-disc space-y-2 pl-5 text-warm-600">
        <li>Firebase Authentication (Anmeldung)</li>
        <li>
          Firebase Realtime Database (u.&nbsp;a. Trinkereignisse, Geräte- und
          Nutzerbezogene Anwendungsdaten)
        </li>
        <li>
          Cloud Functions in der Region europe-west1 (u.&nbsp;a. Verarbeitung von
          Geräteereignissen, Gerätezuordnung und -übergabe, Soft-Löschung von
          Einträgen, WLAN-Profilhilfen, Firmware-bezogene Aufrufe und Feedback)
        </li>
      </ul>
      <p className="text-warm-600">
        Firebase kann Daten auf Servern außerhalb des EWR, insbesondere in den
        USA, verarbeiten. Soweit erforderlich, stützen wir Übermittlungen auf
        geeignete Garantien nach Art. 46 DSGVO (z.&nbsp;B.
        Standardvertragsklauseln) bzw. auf bestehende Zertifizierungen des
        Anbieters. Weitere Informationen:{" "}
        <a
          href="https://firebase.google.com/support/privacy"
          className="underline underline-offset-2 hover:text-ink"
          rel="noopener noreferrer"
          target="_blank"
        >
          https://firebase.google.com/support/privacy
        </a>
        .
      </p>
      <p className="text-warm-600">
        Bluetooth wird für die Einrichtung und Verbindung mit dem HILDE-Gerät
        genutzt. Dabei werden Verbindungsdaten lokal auf dem Endgerät verarbeitet;
        Website-Passwörter werden in der App nicht gespeichert.
      </p>

      <h3 className="font-display text-lg text-ink">
        5.4 Erinnerungen auf dem Gerät
      </h3>
      <p className="text-warm-600">
        Trink-Erinnerungen können lokal auf Ihrem Gerät über die
        Systembenachrichtigungen des Betriebssystems gesteuert werden. Es werden
        derzeit keine Push-Nachrichten über Firebase Cloud Messaging versendet.
        Die Berechtigung für lokale Benachrichtigungen können Sie in den
        Systemeinstellungen Ihres Geräts widerrufen.
      </p>

      <h3 className="font-display text-lg text-ink">
        5.5 Freigabe von Betreuungszugriffen
      </h3>
      <p className="text-warm-600">
        In der App können Sie Organisationen oder Betreuungspersonen auf Anfrage
        Zugriff auf Ihre Trinkdaten in der Freigabeansicht erteilen. Freigaben
        können Sie annehmen, ablehnen oder später widerrufen. Der Widerruf
        beendet den entsprechenden Zugriff. Rechtsgrundlage ist Ihre Einwilligung
        (Art. 6 Abs. 1 lit. a DSGVO bzw. Art. 9 Abs. 2 lit. a DSGVO, soweit
        besondere Kategorien betroffen sind).
      </p>

      <h3 className="font-display text-lg text-ink">
        5.6 Speicherdauer und Löschung in der App
      </h3>
      <p className="text-warm-600">
        Trinkereignisse und zugehörige Anwendungsdaten bleiben gespeichert,
        solange Ihr Nutzerkonto besteht und der Verarbeitungszweck fortbesteht,
        sofern Sie sie nicht früher löschen oder uns zur Löschung auffordern.
      </p>
      <p className="text-warm-600">
        Einzelne Trinkeinträge können Sie in der App löschen. Gelöschte Einträge
        werden als gelöscht markiert und können im Papierkorb wiederhergestellt
        werden, solange die Soft-Löschung besteht. Eine automatische endgültige
        Löschfrist für den Papierkorb ist derzeit nicht festgeschrieben; bei
        Bedarf können Sie die endgültige Entfernung bzw. die Löschung des
        Kontos per E-Mail an die oben genannte Adresse verlangen.
      </p>
      <p className="text-warm-600">
        Nach einem berechtigten Löschersuchen zum Nutzerkonto löschen oder
        anonymisieren wir die zugehörigen Daten, sobald keine gesetzlichen
        Aufbewahrungspflichten entgegenstehen.
      </p>

      <h2 className="font-display text-xl text-ink">
        6. Empfänger personenbezogener Daten
      </h2>
      <p className="text-warm-600">
        Im Rahmen der beschriebenen Verarbeitung können personenbezogene Daten
        insbesondere an folgende Empfänger gelangen:
      </p>
      <ul className="list-disc space-y-2 pl-5 text-warm-600">
        <li>
          Google Ireland Limited / verbundene Google-Unternehmen – Website-Hosting
          (Firebase App Hosting) sowie App-Backend (Firebase Authentication,
          Realtime Database, Cloud Functions)
        </li>
        <li>
          von Ihnen freigegebene Organisationen bzw. Betreuungspersonen – nur im
          Umfang der erteilten Freigabe
        </li>
      </ul>
      <p className="text-warm-600">
        Eine Weitergabe erfolgt nur, soweit dies zur Vertragserfüllung
        erforderlich ist, wir gesetzlich dazu verpflichtet sind, ein
        berechtigtes Interesse besteht oder eine sonstige Rechtsgrundlage die
        Weitergabe erlaubt.
      </p>

      <h2 className="font-display text-xl text-ink">7. Ihre Rechte</h2>
      <p className="text-warm-600">
        Sie haben – soweit die gesetzlichen Voraussetzungen vorliegen – das
        Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der
        Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht, eine
        erteilte Einwilligung zu widerrufen, und ein Beschwerderecht bei einer
        Aufsichtsbehörde. Zur Ausübung dieser Rechte wenden Sie sich bitte an{" "}
        <a
          href="mailto:info@hilde-health.com"
          className="underline underline-offset-2 hover:text-ink"
        >
          info@hilde-health.com
        </a>
        .
      </p>

      <h2 className="font-display text-xl text-ink">
        8. Änderungen dieser Datenschutzerklärung
      </h2>
      <p className="text-warm-600">
        Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie
        stets den aktuellen rechtlichen Anforderungen entspricht oder Änderungen
        unserer Leistungen abbildet. Für Ihren erneuten Besuch gilt die jeweils
        aktuelle Fassung.
      </p>
    </>
  );
}
