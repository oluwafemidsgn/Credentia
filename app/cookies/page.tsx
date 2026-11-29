import Link from "next/link";
import type { Metadata } from "next";
import {
  LegalShell,
  Section,
  SubHeading,
  P,
  Bullets,
  Callout,
  DataTable,
} from "../components/LegalShell";
import { CookieSettingsButton } from "../components/CookieConsent";

export const revalidate = 30;

export const metadata: Metadata = {
  title: "Cookie policy | Credentia",
  description:
    "Which cookies credentia.site sets, why, and how to say no. Checklists work without any optional cookies.",
};

const toc = [
  { id: "what", label: "1. What cookies are" },
  { id: "what-we-use", label: "2. What we use" },
  { id: "choices", label: "3. Your choices" },
  { id: "ads", label: "4. Advertising" },
  { id: "rights", label: "5. Your rights" },
  { id: "changes", label: "6. Change log" },
  { id: "contact", label: "7. Contact" },
];

const EMAIL = "credentia.online@gmail.com";
const linkCls =
  "font-medium text-[#351459] underline decoration-[#ccbaf8] underline-offset-2 hover:text-[#ccbaf8] transition-colors";

export default function CookiePolicy() {
  return (
    <LegalShell
      eyebrow="Cookies"
      title="Cookie policy"
      lastUpdated="November 29, 2026"
      toc={toc}
      intro={
        <>
          <p>
            Credentia works without any optional cookies. You can search and read every checklist
            after saying no.
          </p>
          <p>
            This page lists what is set on your device when you use credentia.site, why, and how
            to change your mind. Read it with our{" "}
            <Link href="/privacy" className={linkCls}>
              privacy policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className={linkCls}>
              terms of use
            </Link>
            .
          </p>
        </>
      }
    >
      <Section id="what" number={1} title="What cookies are">
        <P>
          Cookies are small text files a website stores in your browser. Some are needed for a
          site to work. Others are optional and help the people running the site understand how it
          is used.
        </P>
      </Section>

      <Section id="what-we-use" number={2} title="What we use">
        <SubHeading>Always on (no cookies)</SubHeading>
        <DataTable
          head={["Item", "What it does", "Stored where"]}
          rows={[
            [
              "Your cookie choice",
              "Remembers whether you said yes or no, for 12 months",
              "Your browser's local storage, not a cookie",
            ],
            [
              "Vercel Web Analytics",
              "Counts page views and visits in total. It does not set cookies or follow you to other sites",
              "No cookies",
            ],
            [
              "Hosting (Vercel) and content (Sanity)",
              "Serve the pages and checklists",
              "No cookies on your device",
            ],
          ]}
        />
        <SubHeading>Optional: only if you click &ldquo;Accept all&rdquo;</SubHeading>
        <P>
          Microsoft Clarity shows us, in anonymised form, where people click, scroll and get stuck,
          so we can fix confusing pages. It does not load until you accept.
        </P>
        <DataTable
          head={["Cookie", "Purpose", "Lasts"]}
          rows={[
            ["_clck", "Keeps the same anonymous Clarity ID across visits", "1 year"],
            ["_clsk", "Joins page views into one visit", "1 day"],
            ["CLID", "Identifies the first time Clarity saw this browser", "1 year"],
            ["ANONCHK", "Checks the anonymous ID setting", "10 minutes"],
            ["MR", "Tells Clarity whether to refresh its ID", "7 days"],
            ["MUID", "Microsoft user ID used across Microsoft sites", "1 year"],
            ["SM", "Links the Microsoft ID to the visit", "Until you close the browser"],
          ]}
        />
        <P>
          Cookie names and lifetimes are set by Microsoft and may change. See{" "}
          <a
            href="https://privacy.microsoft.com/privacystatement"
            target="_blank"
            rel="noopener noreferrer"
            className={linkCls}
          >
            Microsoft&apos;s privacy statement
          </a>
          .
        </P>
      </Section>

      <Section id="choices" number={3} title="Your choices">
        <P>
          On your first visit a small box asks whether to allow Clarity. &ldquo;Necessary
          only&rdquo; keeps it off. You can change your answer any time:
        </P>
        <Callout>
          <CookieSettingsButton className={linkCls} /> (also in the footer of every page)
        </Callout>
        <P>You can also clear or block cookies in your browser settings:</P>
        <Bullets
          items={[
            "Chrome: Settings, Privacy and security, Third-party cookies or Delete browsing data",
            "Safari: Settings, Privacy, Manage website data",
            "Firefox: Settings, Privacy and security, Cookies and site data",
            "Edge: Settings, Cookies and site permissions",
          ]}
        />
      </Section>

      <Section id="ads" number={4} title="Advertising">
        <P>
          We do not run ad-network cookies today. If we add advertising, for example on blog posts,
          we will update this page and ask for your consent before any advertising cookie is set.
        </P>
      </Section>

      <Section id="rights" number={5} title="Your rights">
        <P>
          Under the Nigeria Data Protection Act 2023 you can ask what data is held about you, ask
          us to stop processing it, and withdraw consent at any time. Withdrawing consent does not
          affect anything done before you withdrew it. Email{" "}
          <a href={`mailto:${EMAIL}`} className={linkCls}>
            {EMAIL}
          </a>
          . You can also complain to the Nigeria Data Protection Commission.
        </P>
      </Section>

      <Section id="changes" number={6} title="Change log">
        <DataTable
          head={["Date", "What changed"]}
          rows={[
            [
              "29 Nov 2026",
              "First version. Clarity now loads only after consent. Added the cookie choice box and the Cookie settings link.",
            ],
          ]}
        />
      </Section>

      <Section id="contact" number={7} title="Contact">
        <P>
          Questions about cookies:{" "}
          <a href={`mailto:${EMAIL}`} className={linkCls}>
            {EMAIL}
          </a>{" "}
          or the{" "}
          <Link href="/contact" className={linkCls}>
            contact page
          </Link>
          .
        </P>
      </Section>
    </LegalShell>
  );
}
