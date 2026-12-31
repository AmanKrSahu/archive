export type DiagramAccent = 'orange' | 'violet' | 'rose' | 'lime' | 'gold';

export interface StepMeta {
  id: string;
  label: string;
  detail: string;
  accent: DiagramAccent;
  from: [number, number];
  via?: [number, number][];
  to: [number, number];
}

export interface NodeCardProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle: string;
  active: boolean;
  accent: DiagramAccent;
  onSelect: () => void;
}

export interface SeqStep {
  label: string;
  sublabel: string;
  from: number;
  to: number;
  y: number;
}

export interface WorkflowNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle: string;
  accent: DiagramAccent;
  stepIndex: number;
  activeSteps?: number[];
}

export interface WorkflowEdge extends StepMeta {
  labelX?: number;
  labelY?: number;
}

export interface AnimatedWorkflowDiagramProps {
  title: string;
  caption?: string;
  ariaLabel?: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  viewBoxWidth?: number;
  viewBoxHeight?: number;
  stepDuration?: number;
}
