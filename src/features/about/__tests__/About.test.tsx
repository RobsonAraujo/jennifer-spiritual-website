import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { about } from '@/content/en';
import { About } from '../components/About';

describe('About', () => {
  it("shows Jennifer's real photo with a description", () => {
    render(<About />);
    const img = screen.getByRole('img', { name: about.photoAlt });
    expect(img.getAttribute('src')).toMatch(/jennifer-oakes/);
  });

  it('shows the bio and how she works, with no placeholders left', () => {
    render(<About />);
    expect(screen.getByText(about.bio[0]!)).toBeInTheDocument();
    about.practice.forEach((item) => expect(screen.getByText(item)).toBeInTheDocument());
    expect(screen.queryByText(/A PREENCHER/)).toBeNull();
  });
});
