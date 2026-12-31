import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HeroSection } from '@/components/home/HeroSection';

describe('HeroSection', () => {
  it('renders the centered portfolio headline, subtitle, and action links', () => {
    render(<HeroSection />);

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent(/Learning in the open\./i);
    expect(heading).toHaveTextContent(/Building what I love\./i);

    expect(
      screen.getByText(/Notes, experiments, and projects from my journey across AI/i)
    ).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /View Work/i })).toHaveAttribute('href', '/projects');
    expect(screen.getByRole('link', { name: /Read Notes/i })).toHaveAttribute('href', '/journal');
  });
});
