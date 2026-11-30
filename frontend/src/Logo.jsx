import React from 'react';

export default function Logo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="pb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d8a8ff" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <g fill="url(#pb)">
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="32" cy="15" rx="9" ry="14" transform={`rotate(${a} 32 32)`} />
        ))}
      </g>
      <circle cx="32" cy="32" r="12" fill="#fff" />
      <path d="M29 26.5v11l9-5.5z" fill="#7c3aed" />
    </svg>
  );
}