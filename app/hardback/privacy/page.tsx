import type { Metadata } from "next";
import { mdxComponents } from "@/components/mdx-components";

export const metadata: Metadata = {
  title: "Hardback privacy policy | Pixels and Code",
  description:
    "Hardback, the Grimmory reader for iPhone and iPad, sends nothing to us. What stays on your device and what goes to your own server.",
  alternates: {
    canonical: "/hardback/privacy",
  },
};

const { h2: H2, p: P, ul: UL, li: LI, a: A, strong: Strong } = mdxComponents;

const updated = "2026-12-05";

export default function HardbackPrivacyPage() {
  return (
    <>
      <p className="font-mono text-[13px] uppercase tracking-mono text-accent">
        Hardback
      </p>

      <h1 className="mt-8 font-display text-[clamp(2.2rem,5vw,4rem)] uppercase leading-[0.98] tracking-display text-ink">
        Privacy policy
      </h1>

      <p className="mt-6 font-mono text-[13px] text-muted">
        Last updated{" "}
        <time dateTime={updated}>
          {new Date(updated).toLocaleDateString("en-GB", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
      </p>

      <div className="mt-12">
        <P>
          Hardback for Grimmory is a reading app for iPhone and iPad, made by
          Pixels &amp; Code Ltd. It reads books from Grimmory, the open-source
          book server you host yourself.{" "}
          <Strong>Hardback talks only to the Grimmory server you sign in to.</Strong>{" "}
          I run no servers for it and receive nothing from it. There is no
          account with me, and the app contains no analytics, advertising,
          tracking or third-party SDKs.
        </P>
        <P>
          Hardback is independent and not affiliated with the Grimmory
          project.
        </P>

        <H2>What stays on your device</H2>
        <UL>
          <LI>Your server&apos;s addresses and your username.</LI>
          <LI>
            The tokens that keep you signed in, kept in the iOS Keychain. Your
            password is not stored.
          </LI>
          <LI>
            A copy of the Read tab&apos;s lists and the covers, so the app opens
            quickly.
          </LI>
          <LI>Your settings.</LI>
        </UL>
        <P>
          A book you open in another app is downloaded to a temporary folder
          first, and the system clears it. Deleting the app deletes all of it.
        </P>

        <H2>What goes to your Grimmory server</H2>
        <P>
          Like any Grimmory app, Hardback sends your server what it needs to
          keep your library up to date:
        </P>
        <UL>
          <LI>Your sign-in.</LI>
          <LI>Your place in the books you read.</LI>
          <LI>Whether you have finished a book.</LI>
          <LI>Books you put on or take off your shelves.</LI>
          <LI>
            The email addresses you keep in Grimmory for sending books, and the
            books you ask Grimmory to send to them.
          </LI>
        </UL>
        <P>
          Whoever runs that server controls that data, not me. If it is
          someone else&apos;s server, ask them how they look after it.
        </P>

        <H2>How the app connects</H2>
        <P>
          Hardback connects to your server over HTTPS. It uses plain HTTP only
          if you enter an http:// address, for example for a server on your
          home network, and it warns you when you do.
        </P>

        <H2>Children and purchases</H2>
        <P>
          Hardback collects no data from anyone, children included. It is
          free. The optional tips in its Settings unlock nothing and are
          handled entirely by Apple.
        </P>

        <H2>Changes and questions</H2>
        <P>
          If this policy changes, the new version will be published here with
          a new date. Questions go to{" "}
          <A href="mailto:hi@pixels-and-code.co.uk">
            hi@pixels-and-code.co.uk
          </A>
          .
        </P>
        <P>Pixels &amp; Code Ltd, Folkestone, UK.</P>
      </div>
    </>
  );
}
