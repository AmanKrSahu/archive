import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ARROW_MOTION, buttonClassName } from '@/components/ui/button';
import { SimulationBackdrop } from '@/components/home/SimulationBackdrop';

export function ClosingStatementSection() {
  return (
    <section className="relative overflow-hidden border-t border-rule bg-background py-14 sm:py-24 lg:py-28">
      {/* Live Phase-Space & Vector-Field Simulation Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SimulationBackdrop />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_58%_60%_at_50%_50%,var(--background)_22%,transparent_85%)] opacity-85" />
        <div className="absolute inset-x-0 top-0 h-16 bg-linear-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-350 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-medium text-muted-foreground">Along the way</p>
          <h2 className="mt-3 flex flex-col text-2xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            <span className="font-serif font-light italic">Still curious, still learning.</span>
            <span className="mt-1.5">One note and build at a time.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg line-clamp-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Thanks for stopping by—feel free to read through my notes or say hello.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 md:gap-3">
            <Link href="/journal" className={buttonClassName({ variant: 'primary' })}>
              <span>Read Notes</span>
              <ArrowRight className={`h-4 w-4 ${ARROW_MOTION.right}`} />
            </Link>
            <Link
              href="/about"
              className={buttonClassName({ variant: 'outline', className: 'backdrop-blur-xs' })}
            >
              <span>About</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
