import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ClosingStatementSection } from '@/components/home/ClosingStatementSection';

describe('ClosingStatementSection', () => {
  it('renders the closing statement, action links, and simulation backdrop canvas', () => {
    const { container } = render(<ClosingStatementSection />);

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      /Still curious, still learning\./i
    );
    expect(screen.getByRole('link', { name: /Read Notes/i })).toHaveAttribute('href', '/journal');
    expect(screen.getByRole('link', { name: /^About$/i })).toHaveAttribute('href', '/about');
    expect(container.querySelector('canvas')).toBeInTheDocument();
  });
});
