import { act, fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import App from './App';

test('renders the portfolio and its main sections', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: '$kills' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: '爪y Works' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: '@bout Me' })).toBeInTheDocument();
});


test('reveals My Dream only when the star is dropped on the work button', () => {
  class TestPointerEvent extends MouseEvent {
    pointerId: number;
    constructor(type: string, options: PointerEventInit = {}) { super(type, options); this.pointerId = options.pointerId ?? 1; }
  }
  vi.stubGlobal('PointerEvent', TestPointerEvent);
  vi.useFakeTimers();
  sessionStorage.setItem('silvenleaf-journey-visible', 'yes');
  render(<App />);
  const star = screen.getByRole('button', { name: /move star to explore/i });
  const work = screen.getByRole('link', { name: /explore my work/i });
  vi.spyOn(work, 'getBoundingClientRect').mockReturnValue({ left: 100, right: 200, top: 100, bottom: 150, width: 100, height: 50, x: 100, y: 100, toJSON: () => ({}) });
  expect(document.querySelector('.roadmap-nav-link')).not.toBeInTheDocument();
  fireEvent.pointerDown(star, { pointerId: 1, clientX: 10, clientY: 10, button: 0 });
  fireEvent.pointerUp(star, { pointerId: 1, clientX: 50, clientY: 50 });
  expect(document.querySelector('.roadmap-nav-link')).not.toBeInTheDocument();
  fireEvent.pointerDown(star, { pointerId: 1, clientX: 10, clientY: 10, button: 0 });
  fireEvent.pointerMove(star, { pointerId: 1, clientX: 150, clientY: 120 });
  fireEvent.pointerUp(star, { pointerId: 1, clientX: 150, clientY: 120 });
  expect(document.querySelector('.roadmap-nav-link')).toHaveTextContent('My Dream');
  act(() => { vi.advanceTimersByTime(4999); });
  expect(document.querySelector('.roadmap-nav-link')).toBeInTheDocument();
  act(() => { vi.advanceTimersByTime(1); });
  expect(document.querySelector('.roadmap-nav-link')).not.toBeInTheDocument();

  fireEvent.pointerDown(star, { pointerId: 1, clientX: 10, clientY: 10, button: 0 });
  fireEvent.pointerUp(star, { pointerId: 1, clientX: 150, clientY: 120 });
  const link = document.querySelector('.roadmap-nav-link') as HTMLAnchorElement;
  expect(link).toHaveAttribute('href', '/?roadmap');
  link.addEventListener('click', event => event.preventDefault(), { once: true });
  fireEvent.click(link);
  act(() => { vi.advanceTimersByTime(0); });
  expect(document.querySelector('.roadmap-nav-link')).not.toBeInTheDocument();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
