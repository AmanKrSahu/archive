import type { Metadata } from 'next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getAllResearchEntries } from '@/lib/content/loader';
import { ResearchExplorer } from '@/components/research/ResearchExplorer';
import type { ResearchPageProps } from '@/types';

export const metadata: Metadata = {
  title: 'Research',
  description:
    'Ongoing research questions, hypotheses, literature syntheses, mathematical investigations, and experimental notebooks.',
};

export default async function ResearchPage({ searchParams }: ResearchPageProps) {
  const params = await searchParams;
  const entries = getAllResearchEntries().map(entry => {
    const copy = { ...entry } as Partial<typeof entry>;
    delete copy.headings;
    delete copy.content;
    return copy as Omit<typeof entry, 'headings' | 'content'>;
  });

  return (
    <div className="mx-auto max-w-350 px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <SectionHeader
        as="h1"
        accentSection
        section="Questions & experiments"
        title="Questions I'm Exploring"
        subtitle="Personal study notebooks tracking open questions, reading notes, and small experiments I am curious about."
        className="pb-8"
      />

      <div className="mt-10">
        <ResearchExplorer entries={entries} initialDomain={params.domain} />
      </div>
    </div>
  );
}
