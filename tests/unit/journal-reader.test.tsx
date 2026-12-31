import { act, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ArticleReaderShell } from '@/components/journal/ArticleReaderShell';
import { TableOfContents } from '@/components/journal/TableOfContents';
import { EquationBlock } from '@/components/mdx/EquationBlock';
import { ReferenceList } from '@/components/mdx/ReferenceList';
import { rehypeNormalizeKatex } from '@/lib/mdx/rehypeNormalizeKatex';

const SAMPLE_HEADINGS = [
  { id: 'intro', text: '1. Introduction', level: 2 as const },
  { id: 'method', text: '2. Method', level: 2 as const },
];

describe('Journal reader components', () => {
  it('omits manual width switcher, bookmark button, and vertical sidebar line; renders TOC once', () => {
    const { container } = render(
      <ArticleReaderShell
        slug="sample-note"
        title="Sample Note"
        headings={SAMPLE_HEADINGS}
        tags={['Physics', 'Math']}
        prerequisites={['Linear algebra']}
      >
        <p>Article body copy</p>
      </ArticleReaderShell>
    );

    expect(screen.queryByRole('button', { name: 'Compact' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Standard' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Wide' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Bookmark/i })).not.toBeInTheDocument();
    expect(screen.queryByText('On This Plate')).not.toBeInTheDocument();
    expect(screen.getAllByText('On this page')).toHaveLength(1);
    expect(screen.getByText('Reading progress')).toBeInTheDocument();
    expect(screen.getByText('Prerequisites')).toBeInTheDocument();
    expect(screen.getByText('Physics')).toBeInTheDocument();
    expect(container.querySelector('aside')?.className).not.toContain('lg:border-l');
  });

  it('supports project/research reader customization with static topic chips and sidebarSection', () => {
    render(
      <ArticleReaderShell
        slug="sample-project"
        title="Sample Project"
        headings={SAMPLE_HEADINGS}
        tags={['Quantum Simulation', 'VQA']}
        backHref="/projects"
        backLabel="Back to projects"
        tagsHrefPrefix={null}
        sidebarSection={<div>Python · NumPy</div>}
      >
        <p>Case study body</p>
      </ArticleReaderShell>
    );

    expect(screen.getByRole('link', { name: /Back to projects/i })).toHaveAttribute(
      'href',
      '/projects'
    );
    expect(screen.getByText('Python · NumPy')).toBeInTheDocument();
    expect(screen.getByText('Quantum Simulation').tagName).toBe('SPAN');
    expect(screen.queryByRole('link', { name: 'Quantum Simulation' })).not.toBeInTheDocument();
  });

  it('renders EquationBlock with rounded border frame and icon-only copy button', () => {
    const { container } = render(
      <EquationBlock
        number="9.2"
        title="Vis-Viva Orbital Velocity Law"
        latex="v^2 = \mu \left(\frac{2}{r} - \frac{1}{a}\right)"
        note="Valid for conic trajectories."
      />
    );

    const figure = container.querySelector('figure');
    expect(figure?.className).toContain('rounded-xl');
    expect(figure?.className).toContain('border');

    const copyBtn = screen.getByRole('button', { name: 'Copy LaTeX' });
    expect(copyBtn).toHaveTextContent('');
    expect(screen.getByText('Vis-Viva Orbital Velocity Law')).toBeInTheDocument();
  });

  it('normalizes KaTeX 0.16 class names to KaTeX 0.19 katex-* names inside math subtrees', () => {
    const tree = {
      type: 'root',
      children: [
        {
          type: 'element',
          tagName: 'div',
          properties: { className: ['base'] },
          children: [],
        },
        {
          type: 'element',
          tagName: 'span',
          properties: { className: ['katex'] },
          children: [
            {
              type: 'element',
              tagName: 'span',
              properties: { className: ['base'] },
              children: [
                {
                  type: 'element',
                  tagName: 'span',
                  properties: { className: ['strut'] },
                  children: [],
                },
                {
                  type: 'element',
                  tagName: 'span',
                  properties: { className: ['sizing', 'reset-size6', 'size3'] },
                  children: [],
                },
              ],
            },
          ],
        },
      ],
    };

    rehypeNormalizeKatex()(tree);

    expect(tree.children[0]?.properties?.className).toEqual(['base']);
    const katexBase = tree.children[1]?.children?.[0];
    expect(katexBase?.properties?.className).toEqual(['katex-base']);
    expect(katexBase?.children?.[0]?.properties?.className).toEqual(['katex-strut']);
    expect(katexBase?.children?.[1]?.properties?.className).toEqual([
      'katex-sizing',
      'reset-size6',
      'size3',
    ]);
  });

  it('renders ReferenceList without outer bordered grey box or uppercase header', () => {
    const { container } = render(
      <ReferenceList
        items={[
          {
            id: 'ref-1',
            authors: 'Doe, J.',
            year: '2026',
            title: 'Sample Paper',
            venue: 'Journal of Testing',
            url: 'https://example.com',
          },
        ]}
      />
    );

    const section = container.querySelector('section');
    expect(section).toBeInTheDocument();
    expect(section?.className).not.toContain('bg-[var(--bg-surface)]');
    expect(section?.className).not.toContain('border-t');
    expect(screen.getByRole('heading', { level: 2, name: 'References' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Source/i })).toHaveAttribute(
      'href',
      'https://example.com'
    );
  });

  it('updates the active TableOfContents link as the reader scrolls across sections', () => {
    const rafCallbacks: FrameRequestCallback[] = [];
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation(cb => {
      rafCallbacks.push(cb);
      return rafCallbacks.length;
    });
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

    try {
      const { container } = render(
        <div>
          <h2 id="intro">1. Introduction</h2>
          <h2 id="method">2. Method</h2>
          <TableOfContents headings={SAMPLE_HEADINGS} variant="desktop" />
        </div>
      );

      const introEl = container.querySelector('#intro') as HTMLElement;
      const methodEl = container.querySelector('#method') as HTMLElement;
      let introTop = 80;
      let methodTop = 640;

      vi.spyOn(introEl, 'getBoundingClientRect').mockImplementation(
        () => ({ top: introTop }) as DOMRect
      );
      vi.spyOn(methodEl, 'getBoundingClientRect').mockImplementation(
        () => ({ top: methodTop }) as DOMRect
      );

      // Trigger sync against mocked initial positions (jsdom defaults all rects to top: 0)
      act(() => {
        window.dispatchEvent(new Event('scroll'));
        while (rafCallbacks.length > 0) {
          rafCallbacks.shift()?.(performance.now());
        }
      });

      const introLink = screen.getByRole('link', { name: '1. Introduction' });
      const methodLink = screen.getByRole('link', { name: '2. Method' });

      expect(introLink.className).toContain('border-foreground');
      expect(methodLink.className).not.toContain('border-foreground');

      // Scroll past section 2 heading
      introTop = -480;
      methodTop = 80;
      act(() => {
        window.dispatchEvent(new Event('scroll'));
        while (rafCallbacks.length > 0) {
          rafCallbacks.shift()?.(performance.now());
        }
      });

      expect(methodLink.className).toContain('border-foreground');
      expect(introLink.className).not.toContain('border-foreground');
    } finally {
      rafSpy.mockRestore();
      cancelSpy.mockRestore();
    }
  });
});
