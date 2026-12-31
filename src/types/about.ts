export interface ResumeEntry {
  title: string;
  organization: string;
  employmentType?: string;
  location?: string;
  from: string;
  to: string;
  summary?: string;
  highlights?: string[];
  focus?: string;
}

export interface PathStage {
  index: string;
  title: string;
  phase: string;
  note: string;
  coords: { x: number; y: number };
}

export interface CuriosityHorizon {
  index: string;
  title: string;
  note: string;
  diagramColor: string;
  coords: { x: number; y: number };
}
