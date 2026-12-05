import type { Metadata } from "next";
import { mdxComponents } from "@/components/mdx-components";
import { Button } from "@/components/ui";

export const metadata: Metadata = {
  title: "Hardback support | Pixels and Code",
  description:
    "Help with Hardback, the Grimmory reader for iPhone and iPad: connecting to your server, your place in a book, sending books to a Kindle and the formats it reads.",
  alternates: {
    canonical: "/hardback/support",
  },
};

const { h2: H2, p: P, ul: UL, li: LI, a: A } = mdxComponents;

export default function HardbackSupportPage() {
  return (
    <>
      <p className="font-mono text-[13px] uppercase tracking-mono text-accent">
        Hardback
      </p>

      <h1 className="mt-8 font-display text-[clamp(2.2rem,5vw,4rem)] uppercase leading-[0.98] tracking-display text-ink">
        Support
      </h1>

      <p className="mt-6 max-w-[520px] text-lg leading-[1.6] text-muted">
        Something not working, or a book not looking the way it should? Email
        me and I will sort it out.
      </p>

      <div className="mt-10">
        <Button
          as="a"
          href="mailto:hi@pixels-and-code.co.uk?subject=Hardback"
          variant="primary"
        >
          hi@pixels-and-code.co.uk
        </Button>
      </div>

      <div className="mt-12">
        <H2>What Hardback is</H2>
        <P>
          Hardback for Grimmory is a free reading app for iPhone and iPad. It
          reads the books on a Grimmory server, the open-source book server
          you host yourself. You need your own server, or an account on
          someone else&apos;s.{" "}
          <A href="https://github.com/grimmory-tools/grimmory">
            Grimmory&apos;s project page
          </A>{" "}
          explains how to set one up.
        </P>
        <P>
          Hardback is independent and not affiliated with the Grimmory
          project.
        </P>

        <H2>What to include</H2>
        <UL>
          <LI>The book, if it is about one.</LI>
          <LI>What you expected, and what happened instead.</LI>
          <LI>
            Your device, its version of iOS or iPadOS, and your Grimmory
            server&apos;s version.
          </LI>
        </UL>

        <H2>Hardback cannot connect to my server</H2>
        <P>
          Use the address you open Grimmory at in a browser, including whether
          it starts with https:// or http://, and check that it opens in
          Safari on the same device. If your server sits behind a reverse
          proxy, check that the proxy passes requests through to Grimmory.
          Hardback needs Grimmory 3.5 or later, and signs in with a username
          and password.
        </P>

        <H2>A different address at home and away</H2>
        <P>
          If your server has one address on your home network and another
          from outside it, add the second in Hardback&apos;s Settings, under
          your account. Hardback uses whichever answers.
        </P>

        <H2>Your place in a book</H2>
        <P>
          Hardback saves your place to your server as you read, in the same
          form as Grimmory&apos;s web reader, so you can move between them. It
          needs a connection to open a book and to save your place.
        </P>

        <H2>Sending a book to a Kindle</H2>
        <P>
          Grimmory does the sending, from its own mail server, so an admin has
          to set one up in Grimmory first, and your account needs permission
          to email books. Add your Kindle&apos;s Send to Kindle address in
          Hardback&apos;s Settings, under Email, and add the address Grimmory
          sends from to your approved list on Amazon.
        </P>

        <H2>Which books it reads</H2>
        <P>
          The reader opens EPUBs. Books in other formats, such as PDF or
          comics, can be opened in another app from the book&apos;s page.
        </P>

        <H2>Which devices it works on</H2>
        <P>iPhone and iPad with iOS or iPadOS 26.1 or later.</P>

        <H2>Privacy</H2>
        <P>
          Hardback talks only to your Grimmory server and sends nothing to me.
          The <A href="/hardback/privacy">privacy policy</A> has the detail.
        </P>
      </div>
    </>
  );
}
