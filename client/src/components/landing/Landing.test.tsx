import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import Landing from './Landing';
import * as visibility from '../roadmap/visibility';

test('reveals My Dream with the keyboard alternative', () => {
  const reveal = vi.spyOn(visibility, 'revealJourney').mockImplementation(() => {});
  render(<Landing />);
  const star = screen.getByRole('button', { name: /move star to explore/i });
  const work = screen.getByRole('link', { name: /explore my work/i });
  star.focus();
  fireEvent.keyDown(star, { key: 'Enter' });
  expect(work).toHaveFocus();
  fireEvent.keyDown(work, { key: 'Enter' });
  expect(reveal).toHaveBeenCalledOnce();
  reveal.mockRestore();
});
