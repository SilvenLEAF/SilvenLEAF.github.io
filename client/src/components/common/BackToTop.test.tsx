import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import BackToTop from './BackToTop';

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

test('appears after scrolling and returns to the top', () => {
  vi.stubGlobal('scrollY', 0);
  const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  render(<BackToTop />);
  expect(screen.queryByRole('button', { name: 'Back to top' })).not.toBeInTheDocument();
  vi.stubGlobal('scrollY', 400);
  fireEvent.scroll(window);
  fireEvent.click(screen.getByRole('button', { name: 'Back to top' }));
  expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  vi.stubGlobal('scrollY', 0);
  fireEvent.scroll(window);
  expect(screen.queryByRole('button', { name: 'Back to top' })).not.toBeInTheDocument();
});

test('respects reduced-motion preferences', () => {
  vi.stubGlobal('scrollY', 400);
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  render(<BackToTop />);
  fireEvent.click(screen.getByRole('button', { name: 'Back to top' }));
  expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'auto' });
});
