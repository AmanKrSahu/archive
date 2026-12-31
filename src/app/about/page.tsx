import type { Metadata } from 'next';
import { LearningTrajectory } from '@/components/about/LearningTrajectory';
import { ResumeSection } from '@/components/about/ResumeSection';
import { SayHelloSection } from '@/components/about/SayHelloSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EDUCATION_ENTRIES, EXPERIENCE_ENTRIES } from '@/constants';
import { siteConfig } from '@/lib/utils/env';

export const metadata: Metadata = {
  title: 'About',
  description: 'What I am learning, what I enjoy building, and the story behind Archive.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-350 px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <SectionHeader
        as="h1"
        accentSection
        section="About"
        title="About Archive"
        subtitle="Sharing what I am learning, what I love doing, and my journey so far."
        className="pb-8"
      />

      {/* Personal Philosophy */}
      <section className="border-b border-rule py-12">
        <div className="space-y-5 text-[15px] leading-relaxed text-muted-ink">
          <blockquote className="border-l-2 border-foreground pl-5 font-serif text-base italic leading-relaxed text-foreground sm:text-lg">
            “I love learning how things work from first principles, seeing how ideas across
            different fields connect, and turning what I learn into small projects I can share.”
          </blockquote>
          <p className="text-justify">
            I started Archive as an open personal notebook—not to show off finished answers, but to
            document the process of figuring things out: working through derivations, testing ideas
            in small code experiments, and seeing how topics like AI, physics, quantum computing,
            and orbital mechanics connect.
          </p>
          <p className="text-justify">
            I enjoy wandering between disciplines—like using linear algebra to picture quantum
            states, or writing simple numerical simulations to understand motion and control.
            Writing things down here helps me learn more honestly and share the journey with anyone
            else who enjoys these topics.
          </p>
        </div>
      </section>

      {/* Background & Long-Term Interests */}
      <LearningTrajectory />

      {/* Education */}
      <ResumeSection
        section="Academic background"
        title="Education"
        subtitle="Formal engineering study paired with ongoing independent reading."
        entries={EDUCATION_ENTRIES}
      />

      {/* Experience */}
      <ResumeSection
        section="Practice & builds"
        title="Experience"
        subtitle="Software tooling, web engineering, and hands-on research prototypes."
        entries={EXPERIENCE_ENTRIES}
      />

      {/* Contact & Links */}
      <SayHelloSection
        email={siteConfig.NEXT_PUBLIC_CONTACT_EMAIL}
        githubUrl={siteConfig.NEXT_PUBLIC_GITHUB_URL}
        linkedinUrl={siteConfig.NEXT_PUBLIC_LINKEDIN_URL}
      />
    </div>
  );
}
