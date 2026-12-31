import { PHILOSOPHY_PILLARS } from '@/constants';

export function PhilosophyBridge() {
  return (
    <section className="relative z-10 mx-auto max-w-350 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto -mt-6 max-w-5xl overflow-hidden rounded-xl border border-rule bg-background shadow-xs lg:-mt-10">
        <div className="grid grid-cols-1 divide-y divide-rule lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          <div className="flex flex-col items-center justify-center p-5 text-center sm:p-7 lg:col-span-6">
            <div className="max-w-md">
              <p className="text-xs font-medium text-subtle">Why I keep this</p>
              <blockquote className="mt-2.5 font-serif text-lg italic leading-[1.55] text-foreground sm:text-[1.2rem]">
                “I love tracing how things work from the ground up, seeing how ideas across
                different fields connect, and sharing what I learn along the way.”
              </blockquote>
            </div>
          </div>

          <div className="flex flex-col justify-center bg-background p-5 sm:p-7 lg:col-span-6">
            <p className="text-xs font-medium text-subtle">What I love exploring</p>
            <dl className="mt-3 space-y-2">
              {PHILOSOPHY_PILLARS.map(pillar => (
                <div
                  key={pillar.name}
                  className="grid grid-cols-1 gap-1 border-b border-rule pb-1.5 last:border-b-0 last:pb-0 sm:grid-cols-[105px_1fr] sm:items-baseline sm:gap-5"
                >
                  <dt className="text-[13px] font-medium text-ink">{pillar.name}</dt>
                  <dd className="text-left text-xs text-muted-ink">{pillar.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
