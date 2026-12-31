import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DomainsIndex } from '@/components/home/DomainsIndex';
import { SelectedWorkSection } from '@/components/home/SelectedWorkSection';
import type { ProjectEntry } from '@/types/content';

const SAMPLE_PROJECTS: ProjectEntry[] = [
  {
    slug: 'aether-sim-quantum',
    title: 'AetherSim',
    subtitle: 'Statevector & circuit simulator',
    code: 'SYS-01',
    year: '2026',
    domain: 'quantum-information',
    category: 'Quantum Computing',
    status: 'Active',
    isSample: true,
    schematicId: 'quantum-sim',
    problemStatement: 'Explore multi-qubit interference cleanly.',
    technicalApproach: 'Typed statevector engine.',
    resultsSummary: 'Fast interactive simulation.',
    technologies: ['TypeScript', 'WebGL'],
    tags: ['quantum'],
    featured: true,
    readingTime: '6 min read',
    headings: [],
    content: '',
  },
  {
    slug: 'helios-traj-orbital',
    title: 'Helios-Traj',
    subtitle: 'Orbital transfer solver',
    code: 'SYS-02',
    year: '2026',
    domain: 'astronomy-space',
    category: 'Astronomy & Space Technology',
    status: 'Prototype',
    isSample: false,
    schematicId: 'orbital-solver',
    problemStatement: 'Solve two-impulse transfer maneuvers.',
    technicalApproach: 'Keplerian analytical solver.',
    resultsSummary: 'Validated against patched conics.',
    technologies: ['Python', 'NumPy'],
    tags: ['orbital'],
    featured: true,
    readingTime: '5 min read',
    headings: [],
    content: '',
  },
];

describe('Interactive home sections', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('switches DomainsIndex active domain on click (not hover) and updates parameter readout', () => {
    const { container } = render(<DomainsIndex />);

    expect(screen.getByText('Cognitive & neural topology')).toBeInTheDocument();
    expect(container.querySelector('canvas')).toBeInTheDocument();

    const spaceButton = screen.getByRole('button', { name: /Astronomy & Space Engineering/i });
    fireEvent.mouseEnter(spaceButton);
    expect(screen.getByText('Cognitive & neural topology')).toBeInTheDocument();
    expect(screen.queryByText('Keplerian & propulsion conic')).not.toBeInTheDocument();

    fireEvent.click(spaceButton);
    expect(screen.getByText('Keplerian & propulsion conic')).toBeInTheDocument();

    const slider = screen.getByLabelText(/Eccentricity e/i);
    fireEvent.change(slider, { target: { value: '0.64' } });
    expect(screen.getByText(/0\.64/)).toBeInTheDocument();
  });

  it('steps through DomainsIndex topics sequentially when scrolling down and back up on desktop', () => {
    const originalMatchMedia = window.matchMedia;
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === '(min-width: 1024px)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    const rafCallbacks: FrameRequestCallback[] = [];
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation(cb => {
      rafCallbacks.push(cb);
      return rafCallbacks.length;
    });
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

    try {
      render(<DomainsIndex />);
      const section = screen.getByTestId('domains-scroll-section');
      const stickyEl = section.firstElementChild as HTMLElement;

      Object.defineProperty(section, 'offsetHeight', { configurable: true, value: 2600 });
      Object.defineProperty(stickyEl, 'offsetHeight', { configurable: true, value: 600 });

      let mockTop = 64;
      vi.spyOn(section, 'getBoundingClientRect').mockImplementation(
        () =>
          ({
            top: mockTop,
            bottom: mockTop + 2600,
            left: 0,
            right: 1200,
            width: 1200,
            height: 2600,
            x: 0,
            y: mockTop,
            toJSON: () => {},
          }) as DOMRect
      );

      const scrollToProgress = (progress: number) => {
        mockTop = 64 - progress * 2000;
        act(() => {
          window.dispatchEvent(new Event('scroll'));
          while (rafCallbacks.length > 0) {
            const cb = rafCallbacks.shift();
            cb?.(performance.now());
          }
        });
      };

      // Progress down through all 5 topics
      scrollToProgress(0.05);
      expect(screen.getByText('Cognitive & neural topology')).toBeInTheDocument();

      scrollToProgress(0.25);
      expect(screen.getByText('Hilbert & Bloch projection')).toBeInTheDocument();

      scrollToProgress(0.5);
      expect(screen.getByText('Operator & field geometry')).toBeInTheDocument();

      scrollToProgress(0.7);
      expect(screen.getByText('Kinematic & control loop')).toBeInTheDocument();

      scrollToProgress(0.95);
      expect(screen.getByText('Keplerian & propulsion conic')).toBeInTheDocument();

      // Reverse back up to the first topic
      scrollToProgress(0.45);
      expect(screen.getByText('Operator & field geometry')).toBeInTheDocument();

      scrollToProgress(0.02);
      expect(screen.getByText('Cognitive & neural topology')).toBeInTheDocument();
    } finally {
      Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        writable: true,
        value: originalMatchMedia,
      });
    }
  });

  it('steps through DomainsIndex topics on scroll in mobile viewport as well', () => {
    const rafCallbacks: FrameRequestCallback[] = [];
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation(cb => {
      rafCallbacks.push(cb);
      return rafCallbacks.length;
    });
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

    render(<DomainsIndex />);
    const section = screen.getByTestId('domains-scroll-section');
    const stickyEl = section.firstElementChild as HTMLElement;

    Object.defineProperty(section, 'offsetHeight', { configurable: true, value: 1900 });
    Object.defineProperty(stickyEl, 'offsetHeight', { configurable: true, value: 640 });

    let mockTop = 64;
    vi.spyOn(section, 'getBoundingClientRect').mockImplementation(
      () =>
        ({
          top: mockTop,
          bottom: mockTop + 1900,
          left: 0,
          right: 390,
          width: 390,
          height: 1900,
          x: 0,
          y: mockTop,
          toJSON: () => {},
        }) as DOMRect
    );

    mockTop = 64 - 0.85 * 1260;
    act(() => {
      window.dispatchEvent(new Event('scroll'));
      while (rafCallbacks.length > 0) {
        const cb = rafCallbacks.shift();
        cb?.(performance.now());
      }
    });

    expect(screen.getByText('Keplerian & propulsion conic')).toBeInTheDocument();
  });

  it('switches SelectedWorkSection projects and toggles between Simulation and Stack', () => {
    const { container } = render(<SelectedWorkSection projects={SAMPLE_PROJECTS} />);

    expect(container.querySelector('canvas')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'AetherSim' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Stack' }));
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /WebGL/i }));
    expect(screen.getByText(/Real-time canvas and geometric rendering/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next project' }));
    expect(screen.getByRole('heading', { level: 3, name: 'Helios-Traj' })).toBeInTheDocument();
  });
});
