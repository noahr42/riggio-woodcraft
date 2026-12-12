import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Hammer, MapPin, Package, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import heroImage from "@/assets/workshop-hero.jpg";
import taperedLongswordAsset from "@/assets/tapered-longsword.jpg.asset.json";
import straightGuardLongswordAsset from "@/assets/straight-guard-longsword.jpg.asset.json";
import leafBladeSwordAsset from "@/assets/leaf-blade-sword.jpg.asset.json";
import silverArmingSwordAsset from "@/assets/silver-arming-sword.jpg.asset.json";
import runedLongswordAsset from "@/assets/runed-longsword.jpg.asset.json";
import shortSwordScriptAsset from "@/assets/short-sword-script.jpg.asset.json";
import curvedKnifeAsset from "@/assets/curved-knife.jpg.asset.json";
import decoratedLongKnifeAsset from "@/assets/decorated-long-knife.jpg.asset.json";
import carvedDaggerAsset from "@/assets/carved-dagger.jpg.asset.json";

const SITE_NAME = "Riggio Woodcraft";
const CONTACT_EMAIL = "your-email@example.com";
// Import the maker's portrait from src/assets and set it here; null shows an empty frame.
const MAKER_PHOTO: string | null = null;

const TITLE = `${SITE_NAME} — Hand-carved wooden swords`;
const DESCRIPTION =
  "Why I make wooden swords, the swords I've made, and how to get one of your own.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const beliefs = [
  {
    title: "Made to be admired",
    text: "I carefully shape every curve, edge and line so each sword is beautiful from any angle, whether it's in the hand or on the wall.",
  },
  {
    title: "One at a time",
    text: "No moulds, no batches. Each blade is drawn, cut, shaped and finished by hand from a single board.",
  },
  {
    title: "Perfect for gifts",
    text: "A hand-carved sword is a gift nobody expects and nobody forgets — made for the sword enthusiast in your life, or for anyone who loves a striking piece of decor.",
  },
];

// Shown together under one heading, without individual captions.
const SIMPLE_GROUP_TITLE = "Simple Designs";
const simpleSwords = [
  { name: "Tapered longsword", image: taperedLongswordAsset.url },
  { name: "Straight-guard longsword", image: straightGuardLongswordAsset.url },
  { name: "Leaf-blade sword", image: leafBladeSwordAsset.url },
];

const otherSwords = [
  {
    name: "The Silver Arming Sword",
    finish: "Painted",
    text: "A one-handed sword painted to look like steel, with a wrapped brown grip.",
    image: silverArmingSwordAsset.url,
  },
  {
    name: "The Runed Longsword",
    finish: "Painted",
    text: "A silvered longsword with lettering running down the blade and a detailed guard and pommel.",
    image: runedLongswordAsset.url,
  },
  {
    name: "The Short Sword",
    finish: "Painted",
    text: "A curving, leaf-shaped blade with flowing script and a wrapped red-brown grip.",
    image: shortSwordScriptAsset.url,
  },
  {
    name: "The Curved Knife",
    finish: "Painted",
    text: "A sweeping single-edged blade with hand-drawn vines and script, and a dark grip.",
    image: curvedKnifeAsset.url,
  },
  {
    name: "The Decorated Long Knife",
    finish: "Painted",
    text: "A slender, wavy blade with a hand-drawn design and a copper-coloured handle inlay.",
    image: decoratedLongKnifeAsset.url,
  },
  {
    name: "The Carved Dagger",
    finish: "Natural",
    text: "A small dagger cut from a single piece, with a faceted blade and shaped grip.",
    image: carvedDaggerAsset.url,
  },
];

const ways: { icon: LucideIcon; title: string; text: string; action: string; subject: string }[] = [
  {
    icon: Hammer,
    title: "Request a custom sword",
    text: "Tell me the style, size and wood you have in mind, and who it's for. I'll reply with what's possible and how long it will take.",
    action: "Describe your sword",
    subject: "Custom sword request",
  },
  {
    icon: Package,
    title: "Buy a ready-made one",
    text: "I usually have a few finished swords waiting for a home. Ask what's on the rack right now and I'll send you photos.",
    action: "Ask what's available",
    subject: "Which swords are available?",
  },
  {
    icon: MapPin,
    title: "Meet me in person",
    text: "Pick one up and feel the balance for yourself. Write to find out where I'll be showing my work next.",
    action: "Ask where I'll be",
    subject: "Where can I see your swords?",
  },
];

const navLinks = [
  { href: "#why", label: "Why" },
  { href: "#swords", label: "The swords" },
  { href: "#get-one", label: "Get one" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-6 text-ink-foreground">
          <a href="#top" className="font-display text-xl font-semibold tracking-tight">
            {SITE_NAME}
          </a>
          <nav aria-label="Sections" className="flex items-center gap-5 text-sm sm:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-ink-muted transition-colors hover:text-ember"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Mission */}
        <section className="relative isolate flex min-h-svh items-end bg-ink text-ink-foreground">
          <img
            src={heroImage}
            alt=""
            fetchPriority="high"
            width={1792}
            height={1008}
            className="absolute inset-0 -z-20 size-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/55 to-ink/25" />
          <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-40 sm:pb-28">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-ember">
              Why I make wooden swords
            </p>
            <h1 className="mt-6 max-w-4xl font-display text-4xl font-medium leading-[1.08] tracking-tight text-balance sm:text-6xl lg:text-7xl">
              Because I turn my passion into something beautiful; a great gift for a sword
              enthusiast or simply for decor.
            </h1>
            <a
              href="#why"
              className="mt-12 inline-flex items-center gap-2 text-sm font-medium text-ink-foreground transition-colors hover:text-ember"
            >
              Read on <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section id="why" className="scroll-mt-8 border-b border-border">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div>
              <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-balance sm:text-4xl">
                A sword can tell a story made from our hands.
              </h2>
              <div className="mt-10 flex items-center gap-6">
                <div className="aspect-4/5 w-1/3 shrink-0 overflow-hidden rounded-lg bg-muted">
                  {MAKER_PHOTO ? (
                    <img
                      src={MAKER_PHOTO}
                      alt={`The maker behind ${SITE_NAME}`}
                      loading="lazy"
                      width={640}
                      height={800}
                      className="size-full object-cover"
                    />
                  ) : (
                    <div className="flex size-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-border text-muted-foreground">
                      <User className="size-10" aria-hidden="true" />
                      <span className="px-2 text-center text-sm">Your photo goes here</span>
                    </div>
                  )}
                </div>
                <p className="min-w-0 font-display text-lg leading-relaxed">
                  I carve each wooden sword by hand — honest wood, careful shaping, and a piece
                  worth keeping for a lifetime.
                </p>
              </div>
            </div>
            <div>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Most of what we own now is made fast and thrown away faster. I make wooden swords
                because they're the opposite: slow to make, great quality, and impossible to hold
                without feeling a sense of adventure. Whether it's for hanging on the wall or
                completing a costume, I want each one to feel like it was made for the person
                holding it.
              </p>
              <dl className="mt-12 grid gap-8 sm:grid-cols-3">
                {beliefs.map((belief) => (
                  <div key={belief.title} className="border-t-2 border-primary pt-4">
                    <dt className="font-display text-lg font-semibold">{belief.title}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {belief.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="swords" className="scroll-mt-8">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">
              From the bench
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-medium tracking-tight text-balance sm:text-5xl">
              Swords I've made
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              A selection of what I can make. Any of these can be the starting point for yours.
            </p>
            <h3 className="mt-14 font-display text-2xl font-medium tracking-tight sm:text-3xl">
              {SIMPLE_GROUP_TITLE}
            </h3>
            <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {simpleSwords.map((sword) => (
                <li key={sword.name}>
                  <div className="aspect-2/5 overflow-hidden rounded-lg bg-muted">
                    <img
                      src={sword.image}
                      alt={`${sword.name}, a hand-carved wooden sword`}
                      loading="lazy"
                      width={960}
                      height={1920}
                      className="size-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </li>
              ))}
            </ul>
            <ul className="mt-20 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {otherSwords.map((sword) => (
                <li key={sword.name}>
                  <div className="aspect-2/5 overflow-hidden rounded-lg bg-muted">
                    <img
                      src={sword.image}
                      alt={`${sword.name}, a hand-carved wooden sword`}
                      loading="lazy"
                      width={960}
                      height={1920}
                      className="size-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold">{sword.name}</h3>
                    <span className="shrink-0 text-xs font-medium uppercase tracking-widest text-primary">
                      {sword.finish}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{sword.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Ways to get one */}
        <section id="get-one" className="scroll-mt-8 bg-ink text-ink-foreground">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-ember">
              Get one of your own
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-medium tracking-tight text-balance sm:text-5xl">
              Three ways to get a sword from me
            </h2>
            <ul className="mt-14 grid gap-6 lg:grid-cols-3">
              {ways.map((way) => (
                <li
                  key={way.title}
                  className="flex flex-col rounded-lg border border-ink-foreground/15 p-8"
                >
                  <way.icon className="size-7 text-ember" aria-hidden="true" />
                  <h3 className="mt-6 font-display text-2xl font-medium">{way.title}</h3>
                  <p className="mt-3 grow leading-relaxed text-ink-muted">{way.text}</p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(way.subject)}`}
                    className="mt-8 inline-flex items-center justify-center rounded-md bg-ember px-5 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
                  >
                    {way.action}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-12 text-ink-muted">
              Or simply write to me at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-ink-foreground underline underline-offset-4 hover:text-ember"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-ink-muted">
        <div className="mx-auto max-w-6xl border-t border-ink-foreground/15 px-6 py-8 text-sm">
          {SITE_NAME} — hand-carved wooden swords.
        </div>
      </footer>
    </div>
  );
}
