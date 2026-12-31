import type { ComponentProps, ComponentType, ReactNode } from 'react';
import type { ResumeEntry } from './about';
import type {
  DomainDefinition,
  JournalEntry,
  ProjectEntry,
  ReferenceItem,
  ResearchEntry,
  SearchDocument,
  TocHeading,
} from './content';

export interface ResumeSectionProps {
  section: string;
  title: string;
  subtitle?: string;
  entries: ResumeEntry[];
}

export interface SayHelloSectionProps {
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface DomainInteractivePlateProps {
  domain: DomainDefinition;
}

export interface ProjectInteractivePreviewProps {
  schematicId: ProjectEntry['schematicId'];
  compact?: boolean;
}

export interface RecentObservationsSectionProps {
  articles: JournalEntry[];
}

export interface SelectedWorkSectionProps {
  projects: ProjectEntry[];
}

export interface WaveAnimationProps {
  width?: number;
  height?: number;
  pointSize?: number;
  waveSpeed?: number;
  waveIntensity?: number;
  gridDistance?: number;
  className?: string;
}

export interface ArticleReaderShellProps {
  slug: string;
  title: string;
  headings: TocHeading[];
  tags: string[];
  prerequisites?: string[];
  backHref?: string;
  backLabel?: string;
  tagsHrefPrefix?: string | null;
  sidebarSection?: ReactNode;
  children: ReactNode;
}

export interface JournalExplorerProps {
  entries: Array<Omit<JournalEntry, 'headings'>>;
  initialDomain?: string;
  initialCategory?: string;
  initialQuery?: string;
}

export interface JournalNoteCardProps {
  entry: Omit<JournalEntry, 'headings'> | JournalEntry;
}

export interface TableOfContentsProps {
  headings: TocHeading[];
  variant?: 'mobile' | 'desktop' | 'both';
}

export interface BaseBlockProps {
  title?: string;
  number?: string;
  children: ReactNode;
}

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export interface CodePlaygroundProps {
  title: string;
  language?: string;
  initialCode: string;
  expectedOutput: string;
  notes?: string;
}

export interface ComparisonTableProps {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface CopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  iconOnly?: boolean;
  className?: string;
}

export interface EquationBlockProps {
  latex: string;
  number?: string;
  title?: string;
  note?: string;
}

export interface ImageFigureProps {
  src: string;
  alt: string;
  figureNumber?: string;
  caption?: string;
}

export interface ChartDatum {
  label: string | number;
  value: number;
  secondary?: number;
}

export interface InteractiveChartProps {
  title: string;
  subtitle?: string;
  type?: 'line' | 'area' | 'bar';
  xLabel?: string;
  yLabel?: string;
  primaryName?: string;
  secondaryName?: string;
  data: ChartDatum[];
}

export interface PreNodeProps {
  children?: {
    props?: {
      children?: string;
      className?: string;
    };
  };
}

export interface MdxContentProps {
  source: string;
}

export interface MermaidDiagramProps {
  chart: string;
  caption?: string;
}

export interface ReferenceListProps {
  items: ReferenceItem[];
  title?: string;
}

export interface VideoEmbedProps {
  src: string;
  title: string;
  caption?: string;
}

export interface AnimatedThemeTogglerProps {
  className?: string;
}

export interface NavbarProps {
  searchDocuments: SearchDocument[];
}

export interface SearchCommandPaletteProps {
  documents: SearchDocument[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export interface ProjectExplorerProps {
  projects: Array<Omit<ProjectEntry, 'headings' | 'content'>>;
}

export interface ResearchExplorerProps {
  entries: Array<Omit<ResearchEntry, 'headings' | 'content'>>;
  initialDomain?: string;
}

export interface EmptyStatePlaceholderProps {
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface ActiveFilterChip {
  id: string;
  label: string;
  onRemove: () => void;
}

export interface FilterMultiSelectProps {
  options: FilterOption[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder: string;
  ariaLabel?: string;
}

export interface CompactSelectProps {
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
  size?: 'default' | 'sm';
  className?: string;
}

export interface ExplorerToolbarProps {
  query: string;
  onQueryChange: (val: string) => void;
  searchPlaceholder: string;
  filterTitle: string;
  activeFilterCount: number;
  onResetFilters: () => void;
  filterContent: ReactNode;
  sortOptions: FilterOption[];
  sortBy: string;
  onSortChange: (val: string) => void;
  summaryText: string;
  activeChips: ActiveFilterChip[];
  hasAnyFilter: boolean;
}

export type ButtonVariant = 'primary' | 'outline';
export type ButtonSize = 'default' | 'icon';

export interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export interface SectionHeaderProps {
  section: string;
  title: string;
  subtitle?: string;
  as?: 'h1' | 'h2';
  accentSection?: boolean;
  bordered?: boolean;
  action?: ReactNode;
  className?: string;
}
