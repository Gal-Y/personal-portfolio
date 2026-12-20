import React, { useState } from 'react';
import harbour from '../assets/harbour.webp';

function Gull({ className }) {
  return <g className={className}>
    <path className="wing" d="M0 0 Q-4 -6 -12 -5 Q-5 -4 0 2Z" />
    <g transform="scale(-1 1)">
      <path className="wing" d="M0 0 Q-4 -6 -12 -5 Q-5 -4 0 2Z" />
    </g>
  </g>;
}

export default function Harbour() {
  const [loaded, setLoaded] = useState(false);
  return <div className="harbour">
    <img src={harbour} width="1536" height="1024" onLoad={() => setLoaded(true)}
      alt="Sydney Harbour sketched in ink beneath a golden sun" />
    {loaded && <svg className="harbour-ink" viewBox="0 0 600 400" aria-hidden="true">
      <Gull className="gull" />
      <Gull className="gull trailing" />
      <g className="reflections" strokeLinecap="round">
        <path d="M141 290h12m7 0h18m33 0h6m-37 14h13m-50 9h29" />
        <path d="M183 295h10m10 0h22m-64 24h14m22 0h8m-55 9h6" />
        <path d="M139 307h17m44 2h11m-21 17h15m-20 8h10" />
      </g>
    </svg>}
  </div>;
}
