import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { H2, H3, P, UL, Table, InlineCode } from "@/components/ui/Section";
import { Callout } from "@/components/ui/Callout";
import { StepList, Step } from "@/components/ui/StepList";

export const metadata: Metadata = {
  title: "School Services",
  description:
    "WebUntis, edu.Flow, edu.Pay, edu.Card, printing and Portal Digitale Schule (PoDS) at BG Zehnergasse.",
};

export default function ServicesPageEN() {
  return (
    <>
      <PageHeader title="School Services" />

      <P>
        BG Zehnergasse uses several digital platforms for everyday school life.
        Here you will find an overview of all services and how to use them.
      </P>

      {/* ═══ WebUntis ═══ */}
      <H2>WebUntis — Timetable &amp; Class Register</H2>

      <P>
        WebUntis is the digital timetable and electronic class register of the
        school, operated by Gruber &amp; Petters (
        <a href="https://www.untis.at/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">untis.at</a>).
      </P>

      <H3>Access</H3>

      <Table
        headers={["Detail", "Information"]}
        rows={[
          ["Direct link", "bgzehnwn.webuntis.com"],
          ["Username", "lastname.firstname (not the email address)"],
          ["Password", "Your personal school account password"],
        ]}
      />

      <P>
        <strong>Without login:</strong> The timetable, dashboard and office
        hours are publicly visible. Search for &quot;BG Zehnergasse&quot; on{" "}
        <a href="https://webuntis.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">webuntis.com</a>.
      </P>

      <P>
        <strong>With login:</strong> Personal timetable, absence overview
        (open / unexcused / excused) and booking for parent–teacher day.
      </P>

      <Callout type="info" title="Note for parents">
        Parents can access WebUntis through the{" "}
        <a href="https://www.bildung.gv.at" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Bildungsportal</a>{" "}
        or set up their own parent account (see “Self-Registration for
        Parents” below). For problems with your WebUntis
        parent account, please contact{" "}
        <a href="mailto:bnb@bgzwn.at" className="text-primary hover:underline">bnb@bgzwn.at</a>.
      </Callout>

      {/* ─────── Parent self-registration ─────── */}
      <H3>Self-Registration for Parents</H3>

      <P>
        With your own parent account you can see your child&apos;s timetable and
        absences and book parent–teacher meetings. You can set up the account
        yourself in just a few steps.
      </P>

      <Callout type="warning" title="Important: the correct email address">
        Registration only works with <strong>exactly</strong> the email address
        you gave the school as your contact address — usually the same one your{" "}
        <strong>edu.Flow</strong> messages are sent to. If the addresses do not
        match, registration will fail.
      </Callout>

      <StepList>
        <Step title="Open WebUntis and click &quot;Registrieren&quot; (Register)">
          Go to the school&apos;s WebUntis start page:{" "}
          <a
            href="https://bgzehnwn.webuntis.com/WebUntis/?school=bgzehnwn#/basic/login"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            bgzehnwn.webuntis.com
          </a>{" "}
          and click <strong>&quot;Registrieren&quot;</strong> below the login
          button (next to &quot;Noch keinen Zugang?&quot; / Don&apos;t have
          access yet?).
        </Step>
        <Step title="Enter your email address">
          Enter the email address stored at the school and click{" "}
          <strong>&quot;Senden&quot;</strong> (Send).
        </Step>
        <Step title="Click the confirmation link in the email">
          You will receive an email from WebUntis containing a{" "}
          <strong>confirmation link</strong>. Click the link to complete
          registration. If the link does not work, enter the{" "}
          <strong>confirmation code</strong> from the email in the registration
          window instead.
        </Step>
        <Step title="Registration complete">
          You will receive a confirmation email (&quot;Registrierung
          abgeschlossen&quot; / Registration complete). You can now log in —
          your <strong>username</strong> is your email address.
        </Step>
      </StepList>

      <Callout type="info" title="Forgot your password?">
        On the{" "}
        <a
          href="https://bgzehnwn.webuntis.com/WebUntis/?school=bgzehnwn#/basic/login"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          WebUntis start page
        </a>{" "}
        click <strong>&quot;Passwort vergessen?&quot;</strong> (Forgot
        password?). You will receive an email with a new password; to activate
        it, click the link in the email.
      </Callout>

      <P>
        <a
          href="/templates/webuntis-selbstregistrierung-eltern.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          📄 Download the self-registration guide as a PDF (German)
        </a>
      </P>

      <H3>Colour codes in the timetable</H3>
      <Table
        headers={["Colour", "Meaning"]}
        rows={[
          ["🟠 Orange", "Regular lessons"],
          ["🟡 Yellow", "Tests / exams"],
          ["🟣 Purple", "Substitutions / changes"],
          ["🔵 Blue", "Holidays / days off"],
        ]}
      />

      <Callout type="info" title="Schedule changes">
        Changes for the next day are entered by <strong>12:00 PM</strong>.
        After that, the displayed plan is final.
      </Callout>

      <H3>Reporting an absence</H3>

      <StepList>
        <Step title="Click &quot;Report absence&quot; in the dashboard">
          Select the time period (full day or individual hours).
        </Step>
        <Step title="Select category &quot;KR_neu&quot;">
          Optionally add a comment for the class advisor.
        </Step>
        <Step title="Submit written excuse within one week">
          The absence is saved as &quot;open&quot; and must be excused within
          one week.
        </Step>
      </StepList>

      <Callout type="danger" title="Compulsory attendance">
        According to Austrian school law (
        <a href="https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10009600&Paragraf=43" target="_blank" rel="noopener noreferrer">SchUG § 43</a>{" "}
        and{" "}
        <a href="https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10009600&Paragraf=45" target="_blank" rel="noopener noreferrer">§ 45</a>),
        school attendance is compulsory. Parents must notify the class advisor by{" "}
        <strong>7:30 AM on the first day of absence</strong>. A medical
        certificate is required for absences longer than one week or frequent
        short-term illness. Students no longer of compulsory school age who
        are absent without excuse for more than a week, on five
        non-consecutive school days or for 30 lessons in a school year, and
        who do not respond to a written reminder, are deemed to have left the
        school (
        <a href="https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10009600&Paragraf=45" target="_blank" rel="noopener noreferrer">§ 45 para. 5</a>).
      </Callout>

      {/* ═══ edu.Suite ═══ */}
      <H2>edu.Suite — Central Access Portal</H2>

      <P>
        edu.Suite by Quarto Software GmbH (
        <a href="https://edusuite.at/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">edusuite.at</a>
        ) is the shared login portal for edu.Flow, edu.Pay and edu.Card.
      </P>

      <Table
        headers={["Detail", "Information"]}
        rows={[
          ["Portal URL", "edusuite.at/portal/"],
          ["School code", "304046"],
          ["Student login", "Via Office 365 (Microsoft account)"],
          ["Parent login", "Via verified edu.Flow account"],
        ]}
      />

      <P>
        You can also find the link on{" "}
        <a href="https://www.bgzwn.at" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">bgzwn.at</a>{" "}
        under &quot;Weblinks&quot; → &quot;EDUSUITE&quot;.
      </P>

      <Callout type="info" title="Parent synchronisation">
        Parent accounts are synchronised <strong>nightly</strong>. Changes to
        your data will be visible the next day.
      </Callout>

      <Callout type="warning" title="Personal data changed? (address, phone number, name etc.)">
        If your personal data changes (e.g. address, phone number, family
        name, guardianship), please send the update{" "}
        <strong>directly to your child&apos;s class advisor</strong>{" "}
        (Klassenvorstand). The class advisor updates the data in SOKRATES —
        from there it is automatically passed on to edu.Flow and edu.Pay.
        This is the only way to keep all systems up to date.
      </Callout>

      {/* ═══ edu.Flow ═══ */}
      <H2>edu.Flow — Digital Parent Communication</H2>

      <P>
        edu.Flow is the official communication platform between school and
        parents. Student and parent data are imported from the SOKRATES-BUND
        system.
      </P>

      <H3>Initial setup</H3>

      <StepList>
        <Step title="Receive welcome letter">
          At the beginning of the school year you receive a letter with a QR
          code and access data.
        </Step>
        <Step title="Verify your email">
          Scan the QR code or enter the data at{" "}
          <a href="https://edusuite.at/portal/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">edusuite.at/portal/</a>.
          Confirm your email address.
        </Step>
        <Step title="Return the signed letter">
          Give the signed letter back to the class advisor.
        </Step>
        <Step title="Start using the platform">
          With your email and password you now have access to edu.Flow and
          edu.Pay.
        </Step>
      </StepList>

      <P>
        <strong>Access:</strong> Via the{" "}
        <a href="https://edusuite.at/portal/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">edu.Suite portal</a>{" "}
        or directly from the WebUntis main menu.
      </P>

      <UL>
        <li>Mobile-optimised with push notifications</li>
        <li>
          Can be installed as a web app on your home screen —{" "}
          <a
            href="https://www.eduflow.at/EduFlow.Wiki/doku.php?id=portal:webapp"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            guide (German)
          </a>
        </li>
        <li>Each parent gets their own account</li>
      </UL>

      <Callout type="warning" title="Emails not arriving?">
        Especially with <strong>hotmail.com</strong>, <strong>outlook.com</strong>,{" "}
        <strong>live.com</strong> and <strong>yahoo.com</strong>, emails are
        often blocked as spam. Add these senders to your contacts:
        <ul>
          <li><InlineCode>eduflow@bgzwn.at</InlineCode></li>
          <li><InlineCode>edupay@bgzwn.at</InlineCode></li>
        </ul>
        Also check your spam/junk folder.
      </Callout>

      <H3>Forgot password (parents)</H3>
      <P>
        Reset your edu.Flow password here:{" "}
        <a href="https://www.eduflow.at/EduFlow/Account/forgotpassword?tenant=304046&username=" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
          Password reset
        </a>. The IT team <strong>cannot</strong> reset parent passwords — only
        the self-service portal can.
      </P>

      {/* ═══ edu.Pay ═══ */}
      <H2>edu.Pay — Cashless Payment Platform</H2>

      <P>Use edu.Pay to pay school expenses cashlessly:</P>

      <UL>
        <li>Top up edu.Card balance (max. EUR 25 per top-up)</li>
        <li>Order a new edu.Card (student ID, EUR 13)</li>
        <li>Pay for sports weeks &amp; excursions</li>
        <li>Locker and bookshelf rental</li>
      </UL>

      <H3>Sign-in for students</H3>
      <StepList>
        <Step title="Open edu.Suite">
          Go to{" "}
          <a href="https://edusuite.at/portal/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">edusuite.at/portal/</a>{" "}
          and enter the school code <strong>304046</strong>.
        </Step>
        <Step title="Choose &quot;Über Office 365 anmelden&quot; (Sign in with Office 365)">
          Sign in with{" "}
          <InlineCode>lastname.firstname@bgzwn.at</InlineCode>.
        </Step>
      </StepList>

      <H3>Sign-in for parents</H3>
      <P>
        Follow the same steps, but sign in with your verified parent email
        address and your parent password.
      </P>

      <Table
        headers={["Payment method", "Note"]}
        rows={[
          ["EPS transfer", "Online bank transfer — credited immediately"],
          ["Bank transfer", "Takes 2–4 business days"],
        ]}
      />

      <Callout type="info" title="No card payments">
        Credit card and debit card payments are no longer offered due to high
        fees. Please use EPS or a regular bank transfer.
      </Callout>

      <Callout type="info" title="Overpayment / Refund">
        Amounts under EUR 10 can be transferred to the copy card. From
        EUR 10 a refund is possible — send the{" "}
        <a
          href="https://wiki.bgzwn.at/lib/exe/fetch.php?media=antrag_rueckerstattung.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          application form
        </a>{" "}
        with name, class and signature to{" "}
        <a href="mailto:kanzlei@bgzwn.at" className="text-primary hover:underline">kanzlei@bgzwn.at</a>.
      </Callout>

      <Callout type="warning" title="Several children?">
        If you have several children at the school, clear your cookies after
        logging out or use a private / incognito window to avoid mixing up
        accounts.
      </Callout>

      {/* ═══ edu.Card ═══ */}
      <H2>edu.Card — Student ID &amp; Copy Card</H2>

      <P>
        The edu.Card is the official student ID with copy function. Full
        details on ordering, loss reporting, replacement, and the digital
        edu.digicard can be found on the dedicated page:
      </P>

      <Callout type="info" title="Dedicated page">
        <Link
          href="/en/infohub/educard"
          className="text-primary hover:underline font-semibold"
        >
          edu.Card &amp; edu.digicard → View full details
        </Link>
      </Callout>

      {/* ═══ Printing ═══ */}
      <H2>Printing &amp; Copying</H2>

      <Callout type="info" title="For teachers">
        Step-by-step guide for the Follow-Me printer (Windows, Mac, iPad,
        email printing):{" "}
        <Link href="/en/infohub/drucken">Printing with FollowMe</Link>
      </Callout>

      <P>
        The printing system uses SafeQ by Y-Soft. Costs are charged to your
        edu.Card balance.
      </P>

      <Table
        headers={["Method", "Description"]}
        rows={[
          ["FollowMe (school PC)", "Send print job → collect at printer with edu.Card or login"],
          ["Windows / Mac", "Universal Print (cloud) — see guide below"],
          ["iPad", "AirPrint via school WiFi"],
          ["Email print", "Send document to printme@bgzwn.at (from school address)"],
        ]}
      />

      <UL>
        <li>Print jobs are stored for <strong>4 days</strong> in the queue</li>
      </UL>

      <H3>Universal Print (cloud printing)</H3>
      <P>
        Universal Print is the cloud printing service of Microsoft 365. The
        school printers appear directly in the print dialog — no IP addresses
        or driver installation. Requirement: sign in with your school account
        (<InlineCode>lastname.firstname@bgzwn.at</InlineCode>) and an internet
        connection.
      </P>

      <P>
        <strong>Windows (built in):</strong>
      </P>
      <StepList>
        <Step title="Sign in with your school account">
          Be signed in to the Windows PC with your school account (device
          registered with Microsoft Entra — see{" "}
          <Link href="/en/infohub/mdm" className="text-primary hover:underline">
            MDM Setup
          </Link>
          ).
        </Step>
        <Step title="Add a printer">
          Settings → Bluetooth &amp; devices → Printers &amp; scanners →{" "}
          <strong>&quot;Add device&quot;</strong>. The shared Universal Print
          printers are listed.
        </Step>
        <Step title="Select & print">
          Add the printer, then print normally via{" "}
          <InlineCode>Ctrl + P</InlineCode>.
        </Step>
      </StepList>

      <P>
        <strong>macOS:</strong>
      </P>
      <StepList>
        <Step title="Install the Universal Print app">
          Download the <strong>&quot;Universal Print&quot;</strong> app from the{" "}
          <strong>Mac App Store</strong> (search for &quot;Universal
          Print&quot;). Requires <strong>macOS Sonoma 14.6.1</strong> or later.
        </Step>
        <Step title="Sign in with your school account">
          Open the app and sign in with your school account (Microsoft Entra
          ID).
        </Step>
        <Step title="Install the printer">
          In the app, select and install the available school printer(s).
        </Step>
        <Step title="Print">
          Print from any app via <InlineCode>Cmd + P</InlineCode> — the printer
          appears in the print dialog like a normal printer.
        </Step>
      </StepList>

      <Callout type="info" title="Print from anywhere">
        Universal Print is cloud-based — you can print from anywhere with an
        internet connection, not just on the school WiFi. It requires a school
        account with a Universal Print entitlement (included in the
        Microsoft 365 A3 licence).
      </Callout>

      {/* ═══ PoDS ═══ */}
      <H2>Portal Digitale Schule (PoDS)</H2>

      <P>
        PoDS is the platform of the Austrian Federal Ministry of Education for
        digital school administration.
      </P>

      <H3>Activation for students</H3>

      <StepList>
        <Step title="Receive QR code in class">
          You will receive an activation code in DIGIB class. It is valid for{" "}
          <strong>30 days</strong>.
        </Step>
        <Step title="Link with Office 365">
          Select &quot;Register with Office 365&quot; and sign in with{" "}
          <InlineCode>lastname.firstname@bgzwn.at</InlineCode>.
        </Step>
        <Step title="Confirm permissions">
          Confirm the requested permissions — your PoDS account is now linked
          to your school account.
        </Step>
      </StepList>

      <H3>Login</H3>
      <Table
        headers={["Role", "How to sign in"]}
        rows={[
          ["Student", "bildung.gv.at → Login → \"I am a student\" → \"Sign in with Microsoft\""],
          ["Parent", "Via bildung.gv.at → Login with ID Austria or Bildungsportal credentials"],
          ["Teacher", "Via bildung.gv.at with portal credentials"],
        ]}
      />

      <Callout type="info" title="Help with PoDS">
        Guides are available after login at{" "}
        <a href="https://www.bildung.gv.at" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">bildung.gv.at</a>.
        Activation code expired? Contact{" "}
        <a href="mailto:admin@bgzwn.at" className="text-primary hover:underline">admin@bgzwn.at</a>{" "}
        for a new code. Please note: the school is not the operator of PoDS
        and can only provide limited support.
      </Callout>
    </>
  );
}
