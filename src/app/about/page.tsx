import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Beetle Threads",
  description:
    "The story behind Beetle Threads — streetwear born from the underground.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <h1 className="font-display text-display-xl uppercase mb-8">
        The <span className="text-accent">Story</span>
      </h1>

      <div className="space-y-8 text-text-secondary leading-relaxed text-lg">
        <p>
          Beetle Threads started in a garage with a screen printer and an
          obsession with heavyweight cotton. We believed streetwear had lost its
          edge — too many fast-fashion knockoffs, not enough substance.
        </p>

        <p>
          Every piece we make starts with the fabric. We source 240gsm combed
          cotton for our tees and 380gsm fleece for our hoodies. Oversized
          drop-shoulder cuts. No shortcuts. The kind of weight you feel the
          moment you put it on.
        </p>

        <p>
          Our designs draw from the underground — raw typography, bold graphics,
          and the energy of late-night city streets. Each collection is a limited
          run. When it&apos;s gone, it&apos;s gone.
        </p>

        <div className="border-t border-border pt-8 mt-12">
          <h2 className="font-display text-display-lg uppercase text-text-primary mb-4">
            Built Different
          </h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-accent mt-1">&#9632;</span>
              <span>240gsm heavyweight cotton tees</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent mt-1">&#9632;</span>
              <span>380gsm premium fleece hoodies</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent mt-1">&#9632;</span>
              <span>Oversized drop-shoulder construction</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent mt-1">&#9632;</span>
              <span>Screen-printed and embroidered graphics</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent mt-1">&#9632;</span>
              <span>Limited runs — no restocks</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
