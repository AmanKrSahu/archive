import type { Metadata } from 'next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getAllJournalEntries } from '@/lib/content/loader';
import { JournalExplorer } from '@/components/journal/JournalExplorer';
import type { JournalPageProps } from '@/types';

export const metadata: Metadata = {
  title: 'Journal',
  description:
    'Long-form technical notes, mathematical derivations, and scientific explorations across AI, quantum computing, physics, neuroscience, robotics, and astrophysics.',
};

export default async function JournalPage({ searchParams }: JournalPageProps) {
  const params = await searchParams;
  const entries = getAllJournalEntries({ includeDrafts: true, includeArchived: true }).map(
    entry => {
      const copy = { ...entry } as Partial<typeof entry>;
      delete copy.headings;
      return copy as Omit<typeof entry, 'headings'>;
    }
  );

  return (
    <div className="mx-auto max-w-350 px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <SectionHeader
        as="h1"
        accentSection
        section="Journal"
        title="Learning Notes"
        subtitle="Study notes, math derivations, and small code experiments from my learning journey."
        className="pb-8"
      />

      <div className="mt-10">
        <JournalExplorer
          entries={entries}
          initialDomain={params.domain}
          initialCategory={params.category}
          initialQuery={params.q}
        />
      </div>
    </div>
  );
}
