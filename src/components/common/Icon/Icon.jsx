import React from 'react'

export default function Icon({ name, size = 20 }) {
  const paths = {
    arrow: 'M4 12h15m-6-6 6 6-6 6', diagonal: 'M6 18 18 6M7 6h11v11', chevron: 'm6 9 6 6 6-6',
    pin: 'M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
    calendar: 'M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2ZM3 9h18M8 2v4m8-4v4',
    people: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm8 0a4 4 0 0 1 0 8',
    phone: 'M22 17v3a2 2 0 0 1-2 2A20 20 0 0 1 2 4a2 2 0 0 1 2-2h3l2 5-2 2a15 15 0 0 0 8 8l2-2 5 2Z',
    globe: 'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0ZM2 12h20m-10-10c5 5 5 15 0 20-5-5-5-15 0-20Z',
    compass: 'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0Zm-6-4-2 6-6 2 2-6 6-2Z',
    chat: 'M21 11a9 9 0 0 1-13 8l-5 2 2-5a9 9 0 1 1 16-5Z M8 11h8',
    left: 'm15 5-7 7 7 7', right: 'm9 5 7 7-7 7', pause: 'M9 5v14m6-14v14', play: 'm9 5 11 7-11 7Z',
    heart: 'M20.8 5.5a5.2 5.2 0 0 0-7.4 0L12 6.9l-1.4-1.4a5.2 5.2 0 1 0-7.4 7.4L12 22l8.8-9.1a5.2 5.2 0 0 0 0-7.4Z',
    mountain: 'm2 20 7-12 4 6 3-10 6 16H2Zm4-7 3 2 2-3',
    info: 'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0ZM12 11v6m0-10h.01',
    plane: 'M3 17h18M2 10l5 2 5-2-3-6 2-1 5 5 3-1c3-1 4 2 1 3L7 15l-5-3Z',
    hotel: 'M3 19V6m0 9h18v4M3 11h4v4m3 0V9h7a4 4 0 0 1 4 4v2',
    cruise: 'M4 14V8h16v6M8 8V4h8v4M2 14l10-3 10 3-3 5H5l-3-5Zm0 7h20',
    luggage: 'M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 7h14a2 2 0 0 1 2 2v10H3V9a2 2 0 0 1 2-2Zm3 0v12m8-12v12M6 19v2m12-2v2',
    close: 'm5 5 14 14M19 5 5 19', menu: 'M4 6h16M4 12h16M4 18h16',
    document: 'M6 3h8l4 4v14H6ZM14 3v5h4M9 12h6m-6 4h6',
    news: 'M4 4h13v15a2 2 0 0 0 4 0V8h-4M4 4v15a2 2 0 0 0 2 2h13M7 8h7m-7 4h7m-7 4h4',
    shield: 'm12 2 8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6l8-4Zm-3 10 2 2 4-4',
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name] || paths.compass} /></svg>
}

