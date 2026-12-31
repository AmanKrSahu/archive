import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ARROW_MOTION, buttonClassName } from '@/components/ui/button';
import { WaveAnimation } from '@/components/home/WaveAnimation';

export function HeroSection() {
  return (
    <section className="relative h-125 overflow-hidden border-b border-rule sm:h-155">
      <div className="relative z-10 mx-auto flex h-[58%] max-w-7xl flex-col items-center justify-center px-4 pt-6 text-center sm:h-2/3 sm:px-6 sm:pt-14 lg:px-8">
        <h1 className="mb-3.5 flex flex-col text-[2.15rem] font-semibold leading-[1.1] tracking-tight text-foreground sm:mb-4 sm:text-6xl lg:text-7xl">
          <span className="font-serif font-light italic">Learning in the open.</span>
          <span className="mt-2">Building what I love.</span>
        </h1>
        <p className="mx-auto max-w-xl text-[13.5px] leading-relaxed text-muted-foreground sm:line-clamp-2 sm:text-base">
          Notes, experiments, and projects from my journey across AI, neuroscience, quantum,
          physics, robotics, and space.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6 sm:pt-7 md:gap-3">
          <Link
            href="/projects"
            className={buttonClassName({ variant: 'outline', className: 'gap-1' })}
          >
            <span>View Work</span>
            <ArrowUpRight className={`text-muted-foreground ${ARROW_MOTION.upRight}`} size={16} />
          </Link>
          <Link href="/journal" className={buttonClassName({ variant: 'primary' })}>
            <span>Read Notes</span>
          </Link>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 z-10 h-20 w-full bg-linear-to-t from-background to-transparent sm:h-24"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-22 h-full w-full sm:top-35"
      >
        <WaveAnimation waveSpeed={1.2} waveIntensity={10} pointSize={2.6} gridDistance={2} />
      </div>
    </section>
  );
}
