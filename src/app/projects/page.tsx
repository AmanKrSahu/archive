import type { Metadata } from 'next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getAllProjects } from '@/lib/content/loader';
import { ProjectExplorer } from '@/components/projects/ProjectExplorer';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Technical engineering case studies spanning quantum simulation, orbital mechanics, AI agent runtimes, robotics, and scientific computing.',
};

export default function ProjectsPage() {
  const projects = getAllProjects().map(project => {
    const copy = { ...project } as Partial<typeof project>;
    delete copy.headings;
    delete copy.content;
    return copy as Omit<typeof project, 'headings' | 'content'>;
  });

  return (
    <div className="mx-auto max-w-350 px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <SectionHeader
        as="h1"
        accentSection
        section="Projects"
        title="Things I'm Building"
        subtitle="Projects and simulation tools I am building while learning—how each started, my approach, and what I picked up."
        className="pb-8"
      />

      <div className="mt-10">
        <ProjectExplorer projects={projects} />
      </div>
    </div>
  );
}
