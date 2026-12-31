import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { ARROW_MOTION, buttonClassName } from '@/components/ui/button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { NAV_LINKS } from '@/constants';
import { siteConfig } from '@/lib/utils/env';

export function Footer() {
  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-350 px-4 pt-12 sm:px-6 sm:pt-16 lg:px-10 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              bordered={false}
              section="Archive"
              title="Notes from the journey."
              subtitle="A personal notebook of what I am learning, building, and exploring."
              className="max-w-md"
            />
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/journal" className={buttonClassName({ variant: 'primary' })}>
                <span>Read Notes</span>
                <ArrowUpRight className={`h-4 w-4 ${ARROW_MOTION.upRight}`} />
              </Link>
              <Link href="/research" className={buttonClassName({ variant: 'outline' })}>
                <span>Research</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:col-span-7 lg:pl-12">
            <div>
              <h3 className="text-xs font-semibold text-foreground">Archive</h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-muted-foreground sm:mt-4">
                {NAV_LINKS.map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-foreground">Disciplines</h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-muted-foreground sm:mt-4">
                <li>
                  <Link
                    href="/journal?domain=intelligence-computation"
                    className="hover:text-foreground"
                  >
                    Intelligence
                  </Link>
                </li>
                <li>
                  <Link
                    href="/journal?domain=quantum-information"
                    className="hover:text-foreground"
                  >
                    Quantum
                  </Link>
                </li>
                <li>
                  <Link
                    href="/journal?domain=physics-mathematics"
                    className="hover:text-foreground"
                  >
                    Physics &amp; Math
                  </Link>
                </li>
                <li>
                  <Link
                    href="/journal?domain=robotics-autonomous"
                    className="hover:text-foreground"
                  >
                    Robotics
                  </Link>
                </li>
                <li>
                  <Link href="/journal?domain=astronomy-space" className="hover:text-foreground">
                    Space &amp; Cosmos
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 flex items-center justify-between gap-4 border-t border-border pt-6 sm:col-span-1 sm:block sm:border-t-0 sm:pt-0">
              <h3 className="text-xs font-semibold text-foreground">Channels</h3>
              <ul className="flex items-center gap-5 text-sm text-muted-foreground sm:mt-4 sm:block sm:space-y-2.5">
                <li>
                  <a
                    href={siteConfig.NEXT_PUBLIC_GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.NEXT_PUBLIC_LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width bottom horizon baseline with Five-Discipline Technical Schematic Frieze */}
      <div className="mt-8 border-b border-border sm:mt-14">
        <div className="mx-auto max-w-350 overflow-hidden px-4 sm:px-6 lg:px-10">
          <svg
            viewBox="0 0 1200 144"
            preserveAspectRatio="xMidYMax meet"
            className="block h-auto w-full text-muted-foreground/50 sm:h-36 lg:h-40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {/* Zone divider ticks flush with the full-width baseline */}
            {[240, 480, 720, 960].map(x => (
              <line key={x} x1={x} y1="137" x2={x} y2="144" strokeOpacity="0.45" />
            ))}

            {/* 1. Intelligence: 3-layer sparse neural graph (violet) */}
            <g>
              <g strokeOpacity="0.35">
                <line x1="36" y1="24" x2="120" y2="24" />
                <line x1="36" y1="24" x2="120" y2="68" />
                <line x1="36" y1="68" x2="120" y2="24" />
                <line x1="36" y1="68" x2="120" y2="112" />
                <line x1="36" y1="112" x2="120" y2="68" />
                <line x1="36" y1="112" x2="120" y2="112" />
                <line x1="120" y1="24" x2="204" y2="46" />
                <line x1="120" y1="68" x2="204" y2="90" />
                <line x1="120" y1="112" x2="204" y2="90" />
              </g>
              <polyline
                points="36,68 120,68 204,46"
                stroke="var(--wave-violet)"
                strokeOpacity="0.85"
              />
              {[
                [36, 24],
                [36, 112],
                [120, 24],
                [120, 112],
                [204, 90],
              ].map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="4.5" fill="var(--background)" />
              ))}
              {[
                [36, 68],
                [120, 68],
                [204, 46],
              ].map(([cx, cy], idx) => (
                <circle
                  key={`active-${idx}`}
                  cx={cx}
                  cy={cy}
                  r="5"
                  fill="var(--background)"
                  stroke="var(--wave-violet)"
                />
              ))}
            </g>

            {/* 2. Quantum: 3-qubit circuit (rose) */}
            <g>
              <line x1="264" y1="34" x2="456" y2="34" strokeOpacity="0.5" />
              <line x1="264" y1="68" x2="456" y2="68" strokeOpacity="0.5" />
              <line x1="264" y1="102" x2="456" y2="102" strokeOpacity="0.5" />

              {/* Single-qubit gate box */}
              <rect
                x="296"
                y="21"
                width="26"
                height="26"
                rx="4"
                fill="var(--background)"
                stroke="var(--wave-rose)"
              />
              <line
                x1="303"
                y1="34"
                x2="315"
                y2="34"
                stroke="var(--wave-rose)"
                strokeOpacity="0.85"
              />

              {/* Phase gate box on q2 */}
              <rect x="336" y="89" width="26" height="26" rx="4" fill="var(--background)" />

              {/* CNOT q0 -> q1 */}
              <line x1="390" y1="34" x2="390" y2="76" stroke="var(--wave-rose)" />
              <circle cx="390" cy="34" r="4.5" fill="var(--wave-rose)" stroke="none" />
              <circle cx="390" cy="68" r="8" fill="var(--background)" stroke="var(--wave-rose)" />
              <line x1="385" y1="68" x2="395" y2="68" stroke="var(--wave-rose)" />
              <line x1="390" y1="63" x2="390" y2="73" stroke="var(--wave-rose)" />

              {/* Measurement block on q1 */}
              <rect x="424" y="55" width="26" height="26" rx="4" fill="var(--background)" />
              <path d="M 429 73 A 8 8 0 0 1 445 73" strokeOpacity="0.7" />
              <line x1="437" y1="73" x2="443" y2="62" stroke="var(--wave-gold)" />
            </g>

            {/* 3. Physics: Damped wave packet (gold) */}
            <g>
              <line x1="504" y1="68" x2="696" y2="68" strokeDasharray="3 3" strokeOpacity="0.35" />
              <line x1="600" y1="20" x2="600" y2="116" strokeDasharray="2 3" strokeOpacity="0.25" />
              <path
                d="M 508 68 C 517 68, 522 58, 531 58 C 540 58, 545 84, 554 84 C 563 84, 570 38, 581 38 C 591 38, 596 100, 607 100 C 618 100, 624 30, 635 30 C 646 30, 653 84, 663 84 C 672 84, 677 58, 685 58 C 691 58, 694 68, 696 68"
                stroke="var(--wave-gold)"
                strokeOpacity="0.88"
              />
              <circle cx="635" cy="30" r="3.5" fill="var(--wave-gold)" stroke="none" />
              <circle
                cx="607"
                cy="100"
                r="3.5"
                fill="var(--background)"
                stroke="var(--wave-rose)"
              />
            </g>

            {/* 4. Robotics: 2-DOF planar manipulator linkage (lime) */}
            <g>
              {/* Workspace reach arc */}
              <path
                d="M 784 26 A 110 110 0 0 1 930 92"
                strokeDasharray="3 3"
                strokeOpacity="0.35"
              />
              {/* Base pedestal */}
              <line x1="754" y1="116" x2="808" y2="116" strokeOpacity="0.65" />
              <path d="M 768 116 L 774 102 L 788 102 L 794 116" fill="var(--background)" />
              {/* Arm links */}
              <line x1="781" y1="102" x2="846" y2="40" strokeWidth="1.6" />
              <line x1="846" y1="40" x2="922" y2="68" stroke="var(--wave-lime)" strokeWidth="1.6" />
              {/* Joints & end-effector */}
              <circle cx="781" cy="102" r="5.5" fill="var(--background)" />
              <circle cx="846" cy="40" r="5.5" fill="var(--background)" stroke="var(--wave-lime)" />
              <circle cx="922" cy="68" r="4" fill="var(--wave-lime)" stroke="none" />
              <path d="M 927 61 L 938 58 M 927 75 L 938 78" stroke="var(--wave-lime)" />
            </g>

            {/* 5. Astronomy: Keplerian orbital mechanics (violet + gold + rose) */}
            <g>
              <ellipse
                cx="1084"
                cy="70"
                rx="92"
                ry="32"
                transform="rotate(-10 1084 70)"
                stroke="var(--wave-violet)"
                strokeDasharray="4 4"
                strokeOpacity="0.6"
              />
              {/* Focal body */}
              <circle
                cx="1044"
                cy="78"
                r="13"
                fill="var(--background)"
                stroke="var(--wave-gold)"
                strokeOpacity="0.85"
              />
              <circle
                cx="1044"
                cy="78"
                r="4.2"
                fill="var(--wave-gold)"
                fillOpacity="0.85"
                stroke="none"
              />
              {/* Radius vector & orbiting craft */}
              <line x1="1044" y1="78" x2="1168" y2="46" strokeOpacity="0.4" />
              <circle cx="1168" cy="46" r="4.8" fill="var(--wave-rose)" stroke="none" />
              <circle cx="1168" cy="46" r="9" stroke="var(--wave-rose)" strokeOpacity="0.4" />
              {/* Subtle reference star markers */}
              <path d="M 990 28 L 990 36 M 986 32 L 994 32" strokeOpacity="0.4" />
              <path d="M 1156 102 L 1156 110 M 1152 106 L 1160 106" strokeOpacity="0.4" />
            </g>
          </svg>
        </div>
      </div>

      <div className="mx-auto max-w-350 px-4 pt-5 pb-8 sm:px-6 sm:pt-6 sm:pb-10 lg:px-10">
        <div className="flex items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © 2026 Archive
            <span className="hidden sm:inline"> · Always a work in progress.</span>
          </p>
          <a
            href="#top"
            aria-label="Back to top"
            title="Back to top"
            className={buttonClassName({
              variant: 'outline',
              className: 'w-9 shrink-0 px-0 sm:w-auto sm:px-4',
            })}
          >
            <span className="hidden sm:inline">Back to top</span>
            <ArrowUp className={`h-4 w-4 ${ARROW_MOTION.up}`} />
          </a>
        </div>
      </div>
    </footer>
  );
}
