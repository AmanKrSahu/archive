import { HeroSection } from '@/components/home/HeroSection';
import { PhilosophyBridge } from '@/components/home/PhilosophyBridge';
import { DomainsIndex } from '@/components/home/DomainsIndex';
import { SelectedWorkSection } from '@/components/home/SelectedWorkSection';
import { RecentObservationsSection } from '@/components/home/RecentObservationsSection';
import { ClosingStatementSection } from '@/components/home/ClosingStatementSection';
import { getAllJournalEntries, getAllProjects } from '@/lib/content/loader';

export default function HomePage() {
  const projects = getAllProjects();
  const recentArticles = getAllJournalEntries({
    includeDrafts: false,
    includeArchived: false,
  }).slice(0, 6);

  return (
    <>
      <HeroSection />
      <PhilosophyBridge />
      <DomainsIndex />
      <SelectedWorkSection projects={projects} />
      <RecentObservationsSection articles={recentArticles} />
      <ClosingStatementSection />
    </>
  );
}
