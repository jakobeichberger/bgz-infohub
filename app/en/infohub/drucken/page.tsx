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
  title: "Printing with FollowMe — Printing Guide for Teachers",
  description:
    "Printing to the Follow-Me printer (SafeQ) at BG Zehnergasse: locally on the teachers' WiFi, via Microsoft Universal Print or by email to printme@bgzwn.at — for Windows, Mac and iPad, releasing jobs at the copier.",
};

const fileLink =
  "flex items-center gap-3 p-3 rounded-lg bg-card border border-border-app hover:border-primary/40 transition-all hover:-translate-y-0.5 hover:shadow-md group";

const MAC_COMMAND =
  'sudo lpadmin -p FollowMe -D "FollowMe (Schule)" -E -v ipps://sas.bgzwn.at:8050/ipp/print -m everywhere -o auth-info-required=username,password';

const ways = [
  {
    badge: "recommended",
    title: "Locally on the school network",
    text: "Fastest, with all print options. Only on site, on the bgzwn Lehrer WiFi or a network cable.",
    devices: ["Windows", "Mac", "iPad"],
  },
  {
    badge: "also from home",
    title: "Microsoft Universal Print",
    text: "Printing through the Microsoft cloud with your school account. Works anywhere with internet.",
    devices: ["Windows", "Mac"],
  },
  {
    badge: "always works",
    title: "Email to printme@bgzwn.at",
    text: "Send the file as an attachment — no setup at all, from any device.",
    devices: ["all devices"],
  },
];

export default function PrintingPage() {
  return (
    <>
      <PageHeader title="Printing to the Follow-Me Printer" />

      <P>
        All print jobs go into one shared queue called{" "}
        <strong>FollowMe</strong>. Nothing is printed until you sign in at a
        copier in the building and release your job — any copier will do.
        That way nothing is left lying unattended in the output tray.
      </P>

      <Callout type="info" title="Sign-in details">
        <ul>
          <li>
            <strong>Username:</strong> your school username — the same as for
            WiFi and school PCs (without @bgzwn.at)
          </li>
          <li>
            <strong>Password:</strong> your personal school account password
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
              Guide as PDF (German)
            </span>
            <span className="text-xs text-txt-light block">
              For printing — all devices (6 pages)
            </span>
          </div>
        </a>
        <Link href="/en/infohub/wlan" className={fileLink}>
          <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
          <div>
            <span className="text-sm font-medium text-txt group-hover:text-primary transition-colors">
              Set up WiFi
            </span>
            <span className="text-xs text-txt-light block">
              Required for printing locally
            </span>
          </div>
        </Link>
      </div>

      {/* ═══ Three ways ═══ */}
      <H2>Three Ways to the Printer</H2>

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
        Whichever way you use, you collect your printout at a{" "}
        <a href="#collecting-at-the-copier" className="text-primary hover:underline">
          copier at school
        </a>
        .
      </P>

      {/* ═══ Windows ═══ */}
      <H2>Windows Laptop</H2>

      <Callout type="success" title="School PCs and school notebooks: nothing to do">
        FollowMe is already set up on school devices. Simply choose{" "}
        <strong>FollowMe</strong> in the print dialog. The guide below is for
        your <strong>own</strong> Windows laptop.
      </Callout>

      <H3>Locally on the school network (recommended)</H3>
      <StepList>
        <Step title="Connect to the teachers' WiFi">
          WiFi <strong>bgzwn Lehrer</strong> with your school account (see the{" "}
          <Link href="/en/infohub/wlan">WiFi guide</Link>).
        </Step>
        <Step title="Open the print server">
          Press <strong>Windows key + R</strong>, enter the following and
          confirm with <strong>OK</strong>:
          <CopyCode text={"\\\\sas.bgzwn.at"} />
        </Step>
        <Step title="Sign in">
          When asked, enter <InlineCode>{"BGZWN\\username"}</InlineCode> as
          the username and your school password. Tick{" "}
          <strong>Remember my credentials</strong>.
        </Step>
        <Step title="Connect FollowMe">
          Double-click <strong>FollowMe</strong>. If Windows asks about
          installing a driver, confirm with <strong>Install driver</strong>.
          Done — FollowMe now appears in the print dialog.
        </Step>
      </StepList>

      <H3>Microsoft Universal Print (also from home)</H3>
      <StepList>
        <Step title="Connect your school account to Windows">
          <strong>Settings → Accounts → Access work or school →
          Connect</strong> and sign in with{" "}
          <InlineCode>username@bgzwn.at</InlineCode>. Skip this step if the
          account is already listed there.
        </Step>
        <Step title="Add a printer">
          <strong>Settings → Bluetooth &amp; devices → Printers &amp; scanners
          → Add device</strong>. Windows shows the cloud printers of your
          school account.
        </Step>
        <Step title="Choose FollowMe">
          Click <strong>Add device</strong> next to <strong>FollowMe</strong>.
          If it does not appear right away, click{" "}
          <strong>Search for printers in my organization</strong>.
        </Step>
      </StepList>

      {/* ═══ Mac ═══ */}
      <H2>MacBook</H2>

      <H3>Locally on the school network (recommended)</H3>
      <P>
        The quickest way is a single command in Terminal. It sets up FollowMe
        with an encrypted connection.
      </P>
      <StepList>
        <Step title="Connect to the teachers' WiFi">
          WiFi <strong>bgzwn Lehrer</strong> with your school account.
        </Step>
        <Step title="Open Terminal">
          <strong>Cmd + Space</strong>, type <strong>Terminal</strong>, press
          Return.
        </Step>
        <Step title="Paste and run the command">
          Copy the command, paste it into Terminal, press Return. When asked
          for a password, enter the password <strong>of your Mac</strong> (it
          is not shown while you type).
          <CopyCode text={MAC_COMMAND} />
        </Step>
        <Step title="Sign in on your first print">
          Choose <strong>FollowMe (Schule)</strong> in the print dialog. The
          first time, the Mac asks for a username and password: enter your
          school username and school password and tick{" "}
          <strong>Remember this password in my keychain</strong>.
        </Step>
      </StepList>

      <Details title="Without Terminal: via System Settings">
        <strong>System Settings → Printers &amp; Scanners → Add Printer,
        Scanner or Fax</strong>. Click the <strong>IP</strong> icon (globe) at
        the top and enter: address{" "}
        <InlineCode>sas.bgzwn.at:8050</InlineCode>, protocol{" "}
        <strong>IPP (Internet Printing Protocol)</strong>, queue{" "}
        <InlineCode>ipp/print</InlineCode>, name{" "}
        <InlineCode>FollowMe (Schule)</InlineCode>, use{" "}
        <strong>Secure AirPrint</strong> or <strong>AirPrint</strong>. Finish
        with <strong>Add</strong>.
      </Details>

      <H3>Microsoft Universal Print (also from home)</H3>
      <StepList>
        <Step title="Install the app">
          Get the <strong>Universal Print</strong> app by Microsoft from the
          Mac App Store.
        </Step>
        <Step title="Sign in">
          Open the app and sign in with{" "}
          <InlineCode>username@bgzwn.at</InlineCode>.
        </Step>
        <Step title="Add FollowMe">
          Select <strong>FollowMe</strong> in the printer list and click{" "}
          <strong>Add</strong>. It is then available in every print dialog.
        </Step>
      </StepList>

      {/* ═══ iPad ═══ */}
      <H2>iPad</H2>

      <Callout type="info" title="Good to know">
        A printer cannot be added manually on an iPad. On{" "}
        <strong>school iPads</strong>, IT provides FollowMe through device
        management. On a <strong>personal iPad</strong>, printing by email is
        the easiest way.
      </Callout>

      <H3>School iPad on the teachers' WiFi</H3>
      <StepList>
        <Step title="Connect to the teachers' WiFi">
          The iPad must be on the <strong>bgzwn Lehrer</strong> WiFi.
        </Step>
        <Step title="Choose Print">
          In the app, tap <strong>Share</strong> (square with arrow) or{" "}
          <strong>…</strong>, then <strong>Print</strong>.
        </Step>
        <Step title="Select FollowMe">
          Tap <strong>Printer</strong> → <strong>FollowMe</strong>, set copies
          and pages, then <strong>Print</strong>.
        </Step>
        <Step title="Sign in on your first print">
          Enter your school username and school password. The iPad remembers
          them.
        </Step>
      </StepList>

      <H3>Personal iPad</H3>
      <P>
        Share the document as a PDF and email it to{" "}
        <strong>printme@bgzwn.at</strong> — see{" "}
        <a href="#email" className="text-primary hover:underline">
          Printing by Email
        </a>
        .
      </P>

      {/* ═══ Email ═══ */}
      <H2 id="email">Printing by Email</H2>

      <Callout type="warning" title="Only from your school address">
        The printer identifies you by the sender address. Emails from personal
        addresses (Gmail, GMX …) are <strong>not</strong> printed.
      </Callout>

      <StepList>
        <Step title="Write a new email">
          From your <InlineCode>…@bgzwn.at</InlineCode> address (Outlook, the
          Outlook app or outlook.office.com).
        </Step>
        <Step title="Recipient">
          <CopyCode text="printme@bgzwn.at" />
        </Step>
        <Step title="Attach the file">
          PDF, Word, Excel, PowerPoint or images (JPG, PNG). PDF is the most
          reliable. Several attachments in one email are fine.
        </Step>
        <Step title="Send and collect">
          Shortly afterwards the job is available at the copier. It prints
          with the default settings; set colour, duplex and copies at the
          copier before releasing it.
        </Step>
      </StepList>

      {/* ═══ Collecting ═══ */}
      <H2>Collecting at the Copier</H2>

      <StepList>
        <Step title="Go to any copier">
          Your job is waiting at every Follow-Me copier in the building.
        </Step>
        <Step title="Sign in">
          Sign in as usual: hold your card to the reader or enter your
          username and password on the display.
        </Step>
        <Step title="Open your print jobs">
          Choose <strong>Print</strong> or <strong>Druckaufträge</strong> on
          the display. Your waiting jobs are listed.
        </Step>
        <Step title="Release and sign out">
          Select the jobs, change colour, duplex or copies if needed,{" "}
          <strong>Print</strong>. Then always <strong>sign out</strong>.
        </Step>
      </StepList>

      {/* ═══ Troubleshooting ═══ */}
      <H2>If It Does Not Work</H2>

      <H3>My job is not at the copier</H3>
      <P>
        Check that you printed to <strong>FollowMe</strong> and that you are
        signed in at the copier with your own account. Local printing only
        works on the <strong>teachers&apos; WiFi</strong> or a network cable,
        not on the guest or student WiFi.
      </P>

      <H3>The computer keeps asking for the password</H3>
      <P>After a password change, update the saved password:</P>
      <UL>
        <li>
          <strong>Windows:</strong> Credential Manager → delete the entry{" "}
          <InlineCode>sas.bgzwn.at</InlineCode>
        </li>
        <li>
          <strong>Mac:</strong> Keychain Access → delete the entry{" "}
          <InlineCode>sas.bgzwn.at</InlineCode>
        </li>
      </UL>
      <P>Sign in again on your next print.</P>

      <H3>The Mac reports a certificate that is not trusted</H3>
      <P>
        This is known for the school&apos;s print server. If the window shows{" "}
        <InlineCode>sas.bgzwn.at</InlineCode>, click{" "}
        <strong>Continue</strong> or <strong>Trust</strong>. For any other
        address, cancel and contact IT.
      </P>

      <H3>My email was not printed</H3>
      <P>
        Only emails from <InlineCode>…@bgzwn.at</InlineCode> are accepted.
        Save password-protected or very large files as a normal PDF first.
      </P>

      <Callout type="info" title="Nothing helps?">
        Contact the IT team:{" "}
        <a href="mailto:admin@bgzwn.at">admin@bgzwn.at</a> — with your device,
        the way you printed (local, Universal Print or email) and the time of
        the attempt.
      </Callout>

      {/* ═══ Further ═══ */}
      <H2>Related Pages</H2>
      <LinkCards
        items={[
          { href: "/en/infohub/lehrkraefte", label: "Teachers: IT Quick Help", desc: "Projector, PC, audio, Teams, fault ticket" },
          { href: "/en/infohub/wlan", label: "WiFi Guide", desc: "School certificate and WiFi setup" },
          { href: "/en/infohub/office365", label: "Microsoft 365", desc: "School account, Outlook, OneDrive, Teams" },
          { href: "/en/infohub/hilfe", label: "Help & Contacts", desc: "FAQ and contact persons" },
        ]}
      />
    </>
  );
}
