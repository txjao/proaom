import {
  ArrowRight,
  ChartNoAxesCombined,
  CircleGauge,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";

import { Brand } from "@/components/landing/brand";
import { LeaderboardPreview } from "@/components/landing/leaderboard-preview";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: ShieldCheck,
    eyebrow: "Curated identities",
    title: "One player. Every known alias.",
    description:
      "Professional profiles will connect competitive identity, primary ladder account, team, and verified source context.",
  },
  {
    icon: Trophy,
    eyebrow: "Two clear signals",
    title: "Ladder form meets tournament form.",
    description:
      "Official ladder Elo and Talaria Pro Rating will remain separate, visible, and useful for different questions.",
  },
  {
    icon: ScrollText,
    eyebrow: "No black boxes",
    title: "Every position tells its story.",
    description:
      "Methodology, sample size, source coverage, and rating contributions will be available alongside the ranking.",
  },
];

const methodology = [
  {
    step: "01",
    title: "Curate",
    description: "Resolve professional identities and their primary accounts.",
  },
  {
    step: "02",
    title: "Collect",
    description: "Capture ladder snapshots and verified tournament results.",
  },
  {
    step: "03",
    title: "Calculate",
    description: "Run a versioned, tested, and reproducible rating model.",
  },
  {
    step: "04",
    title: "Explain",
    description: "Publish the sources, sample, factors, and every rating delta.",
  },
];

export default function Home() {
  return (
    <div id="top" className="min-h-svh overflow-hidden bg-background">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header className="relative z-20 border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#top" aria-label="Talaria home">
            <Brand />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 text-sm text-muted-foreground md:flex"
          >
            <a className="transition-colors hover:text-foreground" href="#vision">
              Vision
            </a>
            <a
              className="transition-colors hover:text-foreground"
              href="#leaderboard"
            >
              Leaderboard
            </a>
            <a
              className="transition-colors hover:text-foreground"
              href="#methodology"
            >
              Methodology
            </a>
          </nav>

          <a
            href="#leaderboard"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-9 border-primary/35 bg-primary/5 px-4 text-primary hover:border-primary/60 hover:bg-primary/10 hover:text-primary",
            )}
          >
            View preview
          </a>
        </div>
      </header>

      <main id="main-content">
        <section className="relative">
          <div aria-hidden className="talaria-grid absolute inset-0 opacity-45" />
          <div
            aria-hidden
            className="absolute left-1/2 top-0 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-primary/8 blur-[140px]"
          />

          <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:py-24">
            <div className="max-w-3xl">
              <Badge
                variant="outline"
                className="mb-8 h-7 border-primary/30 bg-primary/5 px-3 font-mono text-[0.68rem] uppercase tracking-[0.19em] text-primary"
              >
                <Sparkles data-icon="inline-start" />
                Competitive intelligence for AoM: Retold
              </Badge>

              <p className="mb-5 font-mono text-xs uppercase tracking-[0.28em] text-muted-foreground">
                The signal between the gods and the ladder
              </p>
              <h1 className="font-heading max-w-4xl text-balance text-5xl leading-[0.98] font-medium tracking-[-0.035em] text-foreground sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
                Where the competitive{" "}
                <span className="gold-text italic">pantheon</span> takes shape.
              </h1>
              <p className="mt-8 max-w-2xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                Talaria turns scattered ladder and tournament results into a
                clear, curated view of the Age of Mythology: Retold
                professional scene.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#leaderboard"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-11 bg-primary px-5 text-primary-foreground shadow-[0_0_32px_rgba(212,175,55,0.15)] hover:bg-gold-bright",
                  )}
                >
                  Explore the product vision
                  <ArrowRight data-icon="inline-end" />
                </a>
                <a
                  href="#methodology"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "lg" }),
                    "h-11 px-5 text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )}
                >
                  How rankings will work
                </a>
              </div>

              <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
                  Curated pro identities
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
                  Versioned methodology
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
                  Source-first transparency
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
              <div
                aria-hidden
                className="absolute -inset-10 rounded-full border border-primary/10"
              />
              <div
                aria-hidden
                className="absolute -inset-20 rounded-full border border-primary/5"
              />
              <Card className="relative gap-0 border border-primary/20 bg-card/90 py-0 shadow-2xl shadow-black/50 backdrop-blur">
                <CardHeader className="border-b border-border/70 px-6 py-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-primary">
                        First dispatch
                      </p>
                      <CardTitle className="font-heading mt-2 text-2xl">
                        The professional leaderboard
                      </CardTitle>
                    </div>
                    <Badge
                      variant="secondary"
                      className="border border-primary/15 bg-primary/8 text-primary"
                    >
                      In development
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="px-6 py-6">
                  <div className="mb-6 grid grid-cols-2 gap-3">
                    <div className="rounded-lg border border-border bg-background/45 p-4">
                      <CircleGauge className="mb-4 size-5 text-primary" />
                      <p className="text-sm font-medium">Ladder Elo</p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        Current in-game performance.
                      </p>
                    </div>
                    <div className="rounded-lg border border-border bg-background/45 p-4">
                      <ChartNoAxesCombined className="mb-4 size-5 text-primary" />
                      <p className="text-sm font-medium">Pro Rating</p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        Tournament performance over time.
                      </p>
                    </div>
                  </div>

                  <Separator className="bg-border/80" />

                  <div className="space-y-3 pt-5">
                    {[1, 2, 3].map((position) => (
                      <div
                        key={position}
                        className="flex items-center gap-4 rounded-lg border border-transparent p-2 transition-colors hover:border-primary/10 hover:bg-primary/5"
                      >
                        <span className="w-7 font-mono text-xs text-primary">
                          0{position}
                        </span>
                        <span className="size-9 rounded-full border border-primary/15 bg-secondary" />
                        <div className="min-w-0 flex-1">
                          <div className="h-2.5 w-28 rounded-full bg-foreground/12" />
                          <div className="mt-2 h-1.5 w-16 rounded-full bg-foreground/6" />
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-xs text-foreground/70">—</p>
                          <p className="mt-1 font-mono text-[0.6rem] text-muted-foreground">
                            Awaiting data
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <div className="flex items-center justify-between border-t border-border/70 bg-background/30 px-6 py-4 text-[0.68rem] text-muted-foreground">
                  <span className="uppercase tracking-[0.16em]">
                    Product preview
                  </span>
                  <span>No fabricated rankings</span>
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section id="vision" className="border-y border-border bg-surface-soft">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <div className="max-w-2xl">
              <p className="section-kicker">Built for the competitive scene</p>
              <h2 className="font-heading mt-4 text-4xl tracking-tight sm:text-5xl">
                More than another ladder.
              </h2>
              <p className="mt-5 text-base leading-7 text-muted-foreground">
                Talaria is designed around the questions players and fans
                actually ask: who is active, who is winning meaningful series,
                and why a professional holds their position.
              </p>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <Card
                    key={feature.title}
                    className="border border-border bg-card/70 py-0 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_18px_60px_rgba(0,0,0,0.28)]"
                  >
                    <CardHeader className="px-6 pt-7">
                      <div className="mb-7 flex size-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/8 text-primary">
                        <Icon className="size-5" />
                      </div>
                      <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-primary">
                        {feature.eyebrow}
                      </p>
                      <CardTitle className="font-heading mt-2 text-2xl leading-tight">
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="px-6 pb-7">
                      <CardDescription className="leading-6">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="leaderboard" className="relative">
          <div
            aria-hidden
            className="absolute right-0 top-10 h-96 w-96 rounded-full bg-primary/5 blur-[120px]"
          />
          <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="section-kicker">The first release</p>
                <h2 className="font-heading mt-4 text-4xl tracking-tight sm:text-5xl">
                  A leaderboard with context.
                </h2>
                <p className="mt-5 text-base leading-7 text-muted-foreground">
                  A focused view of recognized professionals, pairing their
                  current ladder signal with transparent competitive
                  performance.
                </p>
              </div>
              <Badge
                variant="outline"
                className="h-7 border-border bg-secondary/60 px-3 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground"
              >
                Preview structure · no live data
              </Badge>
            </div>

            <LeaderboardPreview />
          </div>
        </section>

        <section
          id="methodology"
          className="border-y border-border bg-surface-soft"
        >
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
            <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="section-kicker">Transparent by design</p>
                <h2 className="font-heading mt-4 text-4xl tracking-tight sm:text-5xl">
                  A ranking should be explainable.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
                  Talaria will distinguish sourced facts from calculated
                  ratings. Every published position will carry its methodology,
                  coverage, sample, and last update.
                </p>
              </div>

              <ol className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                {methodology.map((item) => (
                  <li key={item.step} className="bg-card p-6 sm:p-7">
                    <span className="font-mono text-xs text-primary">
                      {item.step}
                    </span>
                    <h3 className="font-heading mt-6 text-2xl">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="relative">
          <div aria-hidden className="talaria-grid absolute inset-0 opacity-25" />
          <div className="relative mx-auto max-w-5xl px-5 py-24 text-center sm:px-8 lg:py-32">
            <Badge
              variant="outline"
              className="border-primary/25 bg-primary/5 text-primary"
            >
              The first ascent
            </Badge>
            <h2 className="font-heading mx-auto mt-6 max-w-3xl text-balance text-4xl tracking-tight sm:text-6xl">
              Talaria is preparing to take flight.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-7 text-muted-foreground">
              The first milestone is intentionally focused: a trustworthy
              professional leaderboard for the Age of Mythology: Retold
              community.
            </p>
            <a
              href="#top"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-9 h-11 bg-primary px-5 text-primary-foreground hover:bg-gold-bright",
              )}
            >
              Return to the top
              <ArrowRight data-icon="inline-end" className="-rotate-90" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card/40">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 text-xs text-muted-foreground sm:px-8 md:flex-row md:items-center md:justify-between">
          <Brand compact />
          <p className="max-w-2xl leading-5 md:text-right">
            Talaria is an independent community project and is not affiliated
            with or endorsed by Microsoft, Xbox Game Studios, or World&apos;s
            Edge.
          </p>
        </div>
      </footer>
    </div>
  );
}
