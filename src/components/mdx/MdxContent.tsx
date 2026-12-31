import type { ReactNode } from 'react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import { rehypeNormalizeKatex } from '@/lib/mdx/rehypeNormalizeKatex';
import { CodeBlock } from '@/components/mdx/CodeBlock';
import { EquationBlock } from '@/components/mdx/EquationBlock';
import {
  DefinitionBlock,
  TheoremBlock,
  ProofBlock,
  ExampleBlock,
  IntuitionBlock,
  ImportantNote,
  WarningBlock,
} from '@/components/mdx/Callouts';
import { CodePlayground } from '@/components/mdx/CodePlayground';
import { ImageFigure } from '@/components/mdx/ImageFigure';
import { VideoEmbed } from '@/components/mdx/VideoEmbed';
import { MermaidDiagram } from '@/components/mdx/MermaidDiagram';
import { InteractiveChart } from '@/components/mdx/InteractiveChart';
import { ComparisonTable } from '@/components/mdx/ComparisonTable';
import { ReferenceList } from '@/components/mdx/ReferenceList';
import { QubitExplorer } from '@/components/scientific/QubitExplorer';
import { OrbitalTransferExplorer } from '@/components/scientific/OrbitalTransferExplorer';
import { GradientDescentExplorer } from '@/components/scientific/GradientDescentExplorer';
import { NeuralSpikeExplorer } from '@/components/scientific/NeuralSpikeExplorer';
import { AuthKitArchitectureDiagram } from '@/components/diagrams/AuthKitArchitectureDiagram';
import { AuthKitRtrSequenceDiagram } from '@/components/diagrams/AuthKitRtrSequenceDiagram';
import { AnimatedWorkflowDiagram } from '@/components/diagrams/AnimatedWorkflowDiagram';
import type { MdxContentProps, PreNodeProps } from '@/types';

function MdxPre(props: PreNodeProps) {
  const childProps = props.children?.props;
  if (!childProps || typeof childProps.children !== 'string') {
    return <pre>{props.children as ReactNode}</pre>;
  }

  const className = childProps.className ?? '';
  const langMatch = /language-([^\s]+)/.exec(className);
  const language = langMatch ? langMatch[1] : 'text';

  return <CodeBlock code={childProps.children} language={language} />;
}

export const sharedMdxComponents = {
  pre: MdxPre as unknown as React.ComponentType<Record<string, unknown>>,
  EquationBlock,
  DefinitionBlock,
  TheoremBlock,
  ProofBlock,
  ExampleBlock,
  IntuitionBlock,
  ImportantNote,
  WarningBlock,
  CodePlayground,
  ImageFigure,
  VideoEmbed,
  MermaidDiagram,
  InteractiveChart,
  ComparisonTable,
  ReferenceList,
  QubitExplorer,
  OrbitalTransferExplorer,
  GradientDescentExplorer,
  NeuralSpikeExplorer,
  AuthKitArchitectureDiagram,
  AuthKitRtrSequenceDiagram,
  AnimatedWorkflowDiagram,
};

export function MdxContent({ source }: MdxContentProps) {
  return (
    <div className="architect-prose">
      <MDXRemote
        source={source}
        components={sharedMdxComponents}
        options={{
          blockJS: false,
          blockDangerousJS: true,
          mdxOptions: {
            remarkPlugins: [remarkGfm, remarkMath],
            rehypePlugins: [rehypeSlug, rehypeKatex, rehypeNormalizeKatex],
          },
        }}
      />
    </div>
  );
}
