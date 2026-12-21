import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { H2, H3, P, UL, InlineCode } from "@/components/ui/Section";
import { Callout } from "@/components/ui/Callout";
import { StepList, Step } from "@/components/ui/StepList";
import { CopyCode } from "@/components/ui/CopyCode";
import { Details } from "@/components/ui/Details";
import { LinkCards } from "@/components/ui/LinkCards";

export const metadata: Metadata = {
  title: "Drucken auf FollowMe — Druckanleitung für Lehrkräfte",
  description:
    "Drucken auf den Follow-Me-Drucker (SafeQ) am BG Zehnergasse: lokal im Lehrer-WLAN, über Microsoft Universal Print oder per E-Mail an printme@bgzwn.at — für Windows, Mac und iPad, Abholen am Kopierer.",
};

const fileLink =
  "flex items-center gap-3 p-3 rounded-lg bg-card border border-border-app hover:border-primary/40 transition-all hover:-translate-y-0.5 hover:shadow-md group";

const MAC_COMMAND =
  'sudo lpadmin -p FollowMe -D "FollowMe (Schule)" -E -v ipps://sas.bgzwn.at:8050/ipp/print -m everywhere -o auth-info-required=username,password';

const ways = [
  {
    badge: "empfohlen",
    title: "Lokal im Schulnetz",
    text: "Am schnellsten und mit allen Druckoptionen. Nur im Haus, im WLAN bgzwn Lehrer oder am Kabel.",
    devices: ["Windows", "Mac", "iPad"],
  },
  {
    badge: "auch von zuhause",
    title: "Microsoft Universal Print",
    text: "Druck über die Microsoft-Cloud mit Ihrem Schulkonto. Funktioniert überall mit Internet.",
    devices: ["Windows", "Mac"],
  },
  {
    badge: "immer möglich",
    title: "E-Mail an printme@bgzwn.at",
    text: "Datei als Anhang schicken — ganz ohne Einrichtung, von jedem Gerät.",
    devices: ["alle Geräte"],
  },
];

export default function DruckenPage() {
  return (
    <>
      <PageHeader title="Drucken auf den Follow-Me-Drucker" />

      <P>
        Alle Druckaufträge landen in einer gemeinsamen Warteschlange namens{" "}
        <strong>FollowMe</strong>. Gedruckt wird erst, wenn Sie sich an einem
        Kopierer im Haus anmelden und Ihren Auftrag freigeben — an welchem,
        ist egal. So bleibt nichts unbeaufsichtigt im Ausgabefach liegen.
      </P>

      <Callout type="info" title="Zugangsdaten">
        <ul>
          <li>
            <strong>Benutzername:</strong> Ihr Schul-Benutzername — derselbe
            wie für WLAN und Schul-PCs (ohne @bgzwn.at)
          </li>
          <li>
            <strong>Kennwort:</strong> Ihr persönliches Schulaccount-Kennwort
          </li>
        </ul>
      </Callout>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
        <a
          href="/templates/followme-druckanleitung.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={fileLink}
        >
          <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
          <div>
            <span className="text-sm font-medium text-txt group-hover:text-primary transition-colors">
              Anleitung als PDF
            </span>
            <span className="text-xs text-txt-light block">
              Zum Ausdrucken — alle Geräte (6 Seiten)
            </span>
          </div>
        </a>
        <Link href="/infohub/wlan" className={fileLink}>
          <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
          <div>
            <span className="text-sm font-medium text-txt group-hover:text-primary transition-colors">
              WLAN einrichten
            </span>
            <span className="text-xs text-txt-light block">
              Voraussetzung für lokales Drucken
            </span>
          </div>
        </Link>
      </div>

      {/* ═══ Drei Wege ═══ */}
      <H2>Drei Wege zum Drucker</H2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-5">
        {ways.map((way) => (
          <div key={way.title} className="flex flex-col rounded-xl border border-border-app bg-card p-4">
            <span className="self-start rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              {way.badge}
            </span>
            <h3 className="mt-3 mb-1.5 font-semibold text-txt">{way.title}</h3>
            <p className="flex-1 text-sm leading-relaxed text-txt-light">{way.text}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {way.devices.map((d) => (
                <span key={d} className="rounded-md border border-border-app px-2 py-0.5 text-xs text-txt">
                  {d}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <P>
        Abholen müssen Sie bei jedem Weg am{" "}
        <a href="#abholen-am-kopierer" className="text-primary hover:underline">
          Kopierer in der Schule
        </a>
        .
      </P>

      {/* ═══ Windows ═══ */}
      <H2>Windows-Laptop</H2>

      <Callout type="success" title="Schul-PCs und Schul-Notebooks: nichts zu tun">
        Auf den Geräten der Schule ist FollowMe bereits eingerichtet. Einfach
        im Druckdialog <strong>FollowMe</strong> wählen. Die Anleitung unten
        ist für Ihren <strong>eigenen</strong> Windows-Laptop.
      </Callout>

      <H3>Lokal im Schulnetz (empfohlen)</H3>
      <StepList>
        <Step title="Mit dem Lehrer-WLAN verbinden">
          WLAN <strong>bgzwn Lehrer</strong> mit Ihrem Schulkonto (siehe{" "}
          <Link href="/infohub/wlan">WLAN-Anleitung</Link>).
        </Step>
        <Step title="Druckserver öffnen">
          <strong>Windows-Taste + R</strong> drücken, eingeben und mit{" "}
          <strong>OK</strong> bestätigen:
          <CopyCode text={"\\\\sas.bgzwn.at"} />
        </Step>
        <Step title="Anmelden">
          Bei der Abfrage als Benutzername{" "}
          <InlineCode>{"BGZWN\\benutzername"}</InlineCode> und Ihr
          Schul-Kennwort eingeben. Häkchen bei{" "}
          <strong>Anmeldedaten speichern</strong> setzen.
        </Step>
        <Step title="FollowMe verbinden">
          Doppelklick auf <strong>FollowMe</strong>. Fragt Windows nach der
          Treiberinstallation, mit <strong>Treiber installieren</strong>{" "}
          bestätigen. Fertig — FollowMe erscheint ab jetzt im Druckdialog.
        </Step>
      </StepList>

      <H3>Microsoft Universal Print (auch von zuhause)</H3>
      <StepList>
        <Step title="Schulkonto mit Windows verbinden">
          <strong>Einstellungen → Konten → Auf Arbeits- oder Schulkonto
          zugreifen → Verbinden</strong> und mit{" "}
          <InlineCode>benutzername@bgzwn.at</InlineCode> anmelden. Ist das
          Konto dort schon eingetragen, diesen Schritt überspringen.
        </Step>
        <Step title="Drucker hinzufügen">
          <strong>Einstellungen → Bluetooth und Geräte → Drucker und Scanner
          → Gerät hinzufügen</strong>. Windows zeigt die Cloud-Drucker Ihres
          Schulkontos an.
        </Step>
        <Step title="FollowMe wählen">
          Bei <strong>FollowMe</strong> auf <strong>Gerät hinzufügen</strong>{" "}
          klicken. Erscheint er nicht sofort, auf{" "}
          <strong>Nach Druckern in meiner Organisation suchen</strong> klicken.
        </Step>
      </StepList>

      {/* ═══ Mac ═══ */}
      <H2>MacBook</H2>

      <H3>Lokal im Schulnetz (empfohlen)</H3>
      <P>
        Der schnellste Weg ist ein einziger Befehl im Terminal. Er richtet
        FollowMe verschlüsselt ein.
      </P>
      <StepList>
        <Step title="Mit dem Lehrer-WLAN verbinden">
          WLAN <strong>bgzwn Lehrer</strong> mit Ihrem Schulkonto.
        </Step>
        <Step title="Terminal öffnen">
          <strong>Cmd + Leertaste</strong>, <strong>Terminal</strong>{" "}
          eingeben, Eingabetaste.
        </Step>
        <Step title="Befehl einfügen und ausführen">
          Befehl kopieren, im Terminal einfügen, Eingabetaste. Bei der Frage
          nach dem Kennwort das Kennwort <strong>Ihres Mac</strong> eingeben
          (es wird beim Tippen nicht angezeigt).
          <CopyCode text={MAC_COMMAND} />
        </Step>
        <Step title="Beim ersten Druck anmelden">
          Im Druckdialog <strong>FollowMe (Schule)</strong> wählen. Beim
          ersten Mal fragt der Mac nach Benutzername und Kennwort:
          Schul-Benutzername und Schul-Kennwort eingeben,{" "}
          <strong>Im Schlüsselbund sichern</strong> anhaken.
        </Step>
      </StepList>

      <Details title="Ohne Terminal: über die Systemeinstellungen">
        <strong>Systemeinstellungen → Drucker &amp; Scanner → Drucker,
        Scanner oder Fax hinzufügen</strong>. Oben auf das Symbol{" "}
        <strong>IP</strong> (Globus) klicken und eintragen: Adresse{" "}
        <InlineCode>sas.bgzwn.at:8050</InlineCode>, Protokoll{" "}
        <strong>IPP (Internet Printing Protocol)</strong>, Warteschlange{" "}
        <InlineCode>ipp/print</InlineCode>, Name{" "}
        <InlineCode>FollowMe (Schule)</InlineCode>, Verwenden{" "}
        <strong>Sichere AirPrint</strong> bzw. <strong>AirPrint</strong>. Mit{" "}
        <strong>Hinzufügen</strong> abschließen.
      </Details>

      <H3>Microsoft Universal Print (auch von zuhause)</H3>
      <StepList>
        <Step title="App installieren">
          Im Mac App Store die App <strong>Universal Print</strong> von
          Microsoft laden.
        </Step>
        <Step title="Anmelden">
          App öffnen und mit <InlineCode>benutzername@bgzwn.at</InlineCode>{" "}
          anmelden.
        </Step>
        <Step title="FollowMe hinzufügen">
          In der Druckerliste <strong>FollowMe</strong> auswählen und{" "}
          <strong>Hinzufügen</strong>. Danach steht er in jedem Druckdialog
          zur Verfügung.
        </Step>
      </StepList>

      {/* ═══ iPad ═══ */}
      <H2>iPad</H2>

      <Callout type="info" title="Gut zu wissen">
        Am iPad lässt sich ein Drucker nicht von Hand eintragen. Auf den{" "}
        <strong>Schul-iPads</strong> stellt die IT FollowMe über die
        Geräteverwaltung bereit. Auf einem <strong>privaten iPad</strong>{" "}
        drucken Sie am einfachsten per E-Mail.
      </Callout>

      <H3>Schul-iPad im Lehrer-WLAN</H3>
      <StepList>
        <Step title="Mit dem Lehrer-WLAN verbinden">
          Das iPad muss im WLAN <strong>bgzwn Lehrer</strong> sein.
        </Step>
        <Step title="Drucken wählen">
          In der App auf <strong>Teilen</strong> (Quadrat mit Pfeil) oder{" "}
          <strong>…</strong> tippen, dann <strong>Drucken</strong>.
        </Step>
        <Step title="FollowMe auswählen">
          Bei <strong>Drucker</strong> auf <strong>FollowMe</strong> tippen,
          Kopien und Seiten einstellen, <strong>Drucken</strong>.
        </Step>
        <Step title="Beim ersten Druck anmelden">
          Schul-Benutzername und Schul-Kennwort eingeben. Das iPad merkt sich
          die Daten.
        </Step>
      </StepList>

      <H3>Privates iPad</H3>
      <P>
        Dokument als PDF teilen und per Mail an{" "}
        <strong>printme@bgzwn.at</strong> schicken — siehe{" "}
        <a href="#email" className="text-primary hover:underline">
          Drucken per E-Mail
        </a>
        .
      </P>

      {/* ═══ E-Mail ═══ */}
      <H2 id="email">Drucken per E-Mail</H2>

      <Callout type="warning" title="Nur von Ihrer Schul-Adresse">
        Der Drucker erkennt Sie an der Absenderadresse. Mails von privaten
        Adressen (Gmail, GMX …) werden <strong>nicht</strong> gedruckt.
      </Callout>

      <StepList>
        <Step title="Neue Mail schreiben">
          Von Ihrer Adresse <InlineCode>…@bgzwn.at</InlineCode> (Outlook,
          Outlook-App oder outlook.office.com).
        </Step>
        <Step title="Empfänger">
          <CopyCode text="printme@bgzwn.at" />
        </Step>
        <Step title="Datei anhängen">
          PDF, Word, Excel, PowerPoint oder Bilder (JPG, PNG). Am
          zuverlässigsten ist <strong>PDF</strong>. Mehrere Anhänge in einer
          Mail sind möglich.
        </Step>
        <Step title="Senden und abholen">
          Kurz danach ist der Auftrag am Kopierer abrufbar. Gedruckt wird mit
          den Standardeinstellungen; Farbe, Duplex und Kopien stellen Sie am
          Kopierer vor dem Freigeben ein.
        </Step>
      </StepList>

      {/* ═══ Abholen ═══ */}
      <H2>Abholen am Kopierer</H2>

      <StepList>
        <Step title="Zu einem beliebigen Kopierer gehen">
          Ihr Auftrag wartet an allen Follow-Me-Kopierern im Haus.
        </Step>
        <Step title="Anmelden">
          Wie gewohnt anmelden: Karte an das Lesegerät halten oder
          Benutzername und Kennwort am Display eingeben.
        </Step>
        <Step title="Druckaufträge öffnen">
          Am Display <strong>Print</strong> bzw.{" "}
          <strong>Druckaufträge</strong> wählen. Ihre wartenden Aufträge
          werden angezeigt.
        </Step>
        <Step title="Freigeben und abmelden">
          Aufträge auswählen, bei Bedarf Farbe, Duplex oder Kopien ändern,{" "}
          <strong>Drucken</strong>. Danach unbedingt{" "}
          <strong>abmelden</strong>.
        </Step>
      </StepList>

      {/* ═══ Problemlösung ═══ */}
      <H2>Wenn es nicht klappt</H2>

      <H3>Mein Auftrag ist am Kopierer nicht da</H3>
      <P>
        Prüfen Sie, ob Sie auf <strong>FollowMe</strong> gedruckt haben und am
        Kopierer mit Ihrem eigenen Konto angemeldet sind. Lokales Drucken
        funktioniert nur im <strong>Lehrer-WLAN</strong> oder am Kabel, nicht
        im Gäste- oder Schüler-WLAN.
      </P>

      <H3>Der Computer fragt ständig nach dem Kennwort</H3>
      <P>
        Nach einer Kennwortänderung das gespeicherte Kennwort aktualisieren:
      </P>
      <UL>
        <li>
          <strong>Windows:</strong> Anmeldeinformationsverwaltung → Eintrag{" "}
          <InlineCode>sas.bgzwn.at</InlineCode> löschen
        </li>
        <li>
          <strong>Mac:</strong> Schlüsselbundverwaltung → Eintrag{" "}
          <InlineCode>sas.bgzwn.at</InlineCode> löschen
        </li>
      </UL>
      <P>Beim nächsten Druck neu anmelden.</P>

      <H3>Der Mac meldet ein Zertifikat, dem nicht vertraut wird</H3>
      <P>
        Das ist beim Druckserver der Schule bekannt. Steht im Fenster{" "}
        <InlineCode>sas.bgzwn.at</InlineCode>, auf <strong>Fortfahren</strong>{" "}
        bzw. <strong>Vertrauen</strong> klicken. Bei jeder anderen Adresse
        abbrechen und die IT verständigen.
      </P>

      <H3>Meine E-Mail wurde nicht gedruckt</H3>
      <P>
        Nur Mails von <InlineCode>…@bgzwn.at</InlineCode> werden angenommen.
        Passwortgeschützte oder sehr große Dateien vorher als normales PDF
        speichern.
      </P>

      <Callout type="info" title="Nichts hilft?">
        Melden Sie sich beim IT-Team:{" "}
        <a href="mailto:admin@bgzwn.at">admin@bgzwn.at</a> — mit Gerät, Weg
        (lokal, Universal Print oder E-Mail) und Uhrzeit des Druckversuchs.
      </Callout>

      {/* ═══ Weiter ═══ */}
      <H2>Weiterführende Seiten</H2>
      <LinkCards
        items={[
          { href: "/infohub/lehrkraefte", label: "Lehrkräfte: IT-Schnellhilfe", desc: "Beamer, PC, Ton, Teams, Fehlerticket" },
          { href: "/infohub/wlan", label: "WLAN-Anleitung", desc: "Schul-Zertifikat und WLAN einrichten" },
          { href: "/infohub/office365", label: "Microsoft 365", desc: "Schulkonto, Outlook, OneDrive, Teams" },
          { href: "/infohub/hilfe", label: "Hilfe & Kontakte", desc: "FAQ und Ansprechpersonen" },
        ]}
      />
    </>
  );
}
