import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { Navbar } from '@/components/navigation/Navbar';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({ push: vi.fn() }),
}));

describe('Navbar', () => {
  it('renders logo and nav links on the left with search bar and theme toggle on the right', () => {
    render(
      <ThemeProvider>
        <Navbar searchDocuments={[]} />
      </ThemeProvider>
    );

    const nav = screen.getByRole('navigation', { name: /Primary navigation/i });
    const groups = Array.from(nav.children);
    expect(groups).toHaveLength(2);

    const leftGroup = groups[0]!;
    const rightGroup = groups[1]!;

    expect(leftGroup).toContainElement(screen.getByRole('link', { name: /Archive/i }));
    const navLinks = Array.from(leftGroup.querySelectorAll('a')).map(el => el.textContent?.trim());
    expect(navLinks).toEqual(['Archive', 'About', 'Journal', 'Books', 'Projects', 'Research']);

    expect(rightGroup).toContainElement(
      screen.getByRole('button', { name: /Open global archive search/i })
    );

    const themeButton = screen.getByRole('button', { name: /Switch to light theme/i });
    expect(rightGroup).toContainElement(themeButton);
    expect(document.documentElement).toHaveClass('dark');

    fireEvent.click(themeButton);
    expect(document.documentElement).not.toHaveClass('dark');
    expect(screen.getByRole('button', { name: /Switch to dark theme/i })).toBeInTheDocument();
  });
});
