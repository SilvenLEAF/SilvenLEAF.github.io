import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import Slider from './Slider';

const slider = vi.hoisted(() => ({
  destroyed: false,
  realIndex: 0,
  autoplay: { start: vi.fn(), stop: vi.fn() },
  slidePrev: vi.fn(),
  slideNext: vi.fn(),
  slideToLoop: vi.fn(),
}));

vi.mock('swiper/react', async () => {
  const React = await import('react');
  return {
    Swiper: ({ children, onSwiper }: { children: React.ReactNode; onSwiper: (instance: unknown) => void }) => {
      React.useEffect(() => { onSwiper(slider); }, [onSwiper]);
      return <div>{children}</div>;
    },
    SwiperSlide: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  };
});

afterEach(() => { vi.clearAllMocks(); vi.unstubAllGlobals(); });

test('provides project links and controls to navigate and pause motion', async () => {
  vi.stubGlobal('IntersectionObserver', undefined);
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
  Object.defineProperty(document, 'hidden', { configurable: true, value: false });
  render(<Slider />);
  expect(screen.getByRole('link', { name: 'View Domain Checker project' })).toHaveAttribute('href', '#DomainChecker');
  await waitFor(() => expect(slider.autoplay.start).toHaveBeenCalled());
  fireEvent.click(screen.getByRole('button', { name: 'Next project' }));
  expect(slider.slideNext).toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Show Music App' }));
  expect(slider.slideToLoop).toHaveBeenCalledWith(5);
  fireEvent.click(screen.getByRole('button', { name: 'Pause carousel' }));
  expect(screen.getByRole('button', { name: 'Play carousel' })).toBeInTheDocument();
  expect(slider.autoplay.stop).toHaveBeenCalled();
});

test('does not autoplay when reduced motion is preferred', () => {
  vi.stubGlobal('IntersectionObserver', undefined);
  vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
  render(<Slider />);
  expect(slider.autoplay.start).not.toHaveBeenCalled();
  expect(screen.queryByRole('button', { name: 'Pause carousel' })).not.toBeInTheDocument();
});
