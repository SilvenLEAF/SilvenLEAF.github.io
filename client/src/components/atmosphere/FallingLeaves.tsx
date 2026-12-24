import type { CSSProperties } from 'react';

const leaves = [
  { left: '9%', duration: '27s', delay: '-8s', size: '25px', drift: '38px' },
  { left: '29%', duration: '32s', delay: '-22s', size: '19px', drift: '-45px' },
  { left: '49%', duration: '29s', delay: '-3s', size: '22px', drift: '55px' },
  { left: '70%', duration: '34s', delay: '-16s', size: '18px', drift: '-36px' },
  { left: '88%', duration: '30s', delay: '-25s', size: '23px', drift: '-42px' },
];

export default function FallingLeaves() {
  return (
    <div className="falling-leaves" aria-hidden="true">
      {leaves.map((leaf, index) => (
        <span key={index} className="falling-leaf" style={{
          '--leaf-left': leaf.left,
          '--leaf-duration': leaf.duration,
          '--leaf-delay': leaf.delay,
          '--leaf-size': leaf.size,
          '--leaf-drift': leaf.drift,
        } as CSSProperties}>
          <svg viewBox="0 0 64 72" fill="currentColor" focusable="false">
            <path d="M32 1 26.7 11.5l-3.8-3 1.7 14.1-6.7-7.1-1.6 4.1-8.1-3.5 3.2 11.4-4.5 1.4 9.1 8.4-3.3 2.6 13.6 2.5-1.7 5.2 6.5-1.6-.7 19.5h3.2l-.7-19.5 6.5 1.6-1.7-5.2 13.6-2.5-3.3-2.6 9.1-8.4-4.5-1.4 3.2-11.4-8.1 3.5-1.6-4.1-6.7 7.1 1.7-14.1-3.8 3L32 1Z" />
          </svg>
        </span>
      ))}
    </div>
  );
}
