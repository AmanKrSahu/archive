import { ArrowUpRight, Code2, Globe, Mail } from 'lucide-react';
import { SimulationBackdrop } from '@/components/home/SimulationBackdrop';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ARROW_MOTION } from '@/components/ui/button';
import type { SayHelloSectionProps } from '@/types';

export function SayHelloSection({ email, githubUrl, linkedinUrl }: SayHelloSectionProps) {
  const mailHref = `mailto:${email}`;

  return (
    <section className="py-12">
      <div className="relative overflow-hidden rounded-2xl border border-rule bg-background">
        {/* Live Vector-Field Simulation Backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <SimulationBackdrop />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_85%_at_25%_50%,var(--background)_35%,transparent_95%)] opacity-90" />
          <div className="absolute inset-x-0 top-0 h-10 bg-linear-to-b from-background to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-background to-transparent" />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
          {/* Left Intro */}
          <div className="flex flex-col justify-center p-5 sm:p-7 lg:col-span-7 lg:p-10">
            <SectionHeader
              bordered={false}
              section="Say hello"
              title="Always happy to connect."
              subtitle="Open to swapping study notes, comparing experiments, or building something together."
              className="max-w-lg"
            />
          </div>

          {/* Right Channel Directory */}
          <div className="grid auto-rows-fr divide-y divide-rule border-t border-rule bg-background/85 backdrop-blur-xs lg:col-span-5 lg:border-t-0 lg:border-l">
            <a
              href={mailHref}
              className="group flex items-center justify-between gap-4 p-4 transition-colors hover:bg-background sm:p-6 lg:p-7"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-rule bg-background text-foreground">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-foreground">Email</div>
                  <div className="truncate font-mono text-xs text-muted-ink">{email}</div>
                </div>
              </div>
              <ArrowUpRight
                className={`h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-foreground ${ARROW_MOTION.upRight}`}
              />
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 p-4 transition-colors hover:bg-background sm:p-6 lg:p-7"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-rule bg-background text-foreground">
                  <Code2 className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-foreground">GitHub</div>
                  <div className="truncate text-xs text-muted-ink">
                    Experiments, prototypes &amp; notebooks
                  </div>
                </div>
              </div>
              <ArrowUpRight
                className={`h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-foreground ${ARROW_MOTION.upRight}`}
              />
            </a>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 p-4 transition-colors hover:bg-background sm:p-6 lg:p-7"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-rule bg-background text-foreground">
                  <Globe className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-foreground">LinkedIn</div>
                  <div className="truncate text-xs text-muted-ink">
                    Background &amp; engineering work
                  </div>
                </div>
              </div>
              <ArrowUpRight
                className={`h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-foreground ${ARROW_MOTION.upRight}`}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
