import React from 'react'

export function WhatsAppMark({ size = 24 }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21.3 11.8a9.2 9.2 0 0 1-13.5 8.1L3 21.2l1.3-4.7a9.2 9.2 0 1 1 17-4.7Z" />
    <path d="M9.1 7.4c-.3-.7-.6-.7-1-.7-.6 0-1.2.6-1.2 1.6 0 3.2 4.6 7.6 7.8 7.6.8 0 1.6-.6 1.7-1.3.1-.4-.2-.6-.6-.8l-1.7-.9c-.4-.2-.6-.1-.8.2l-.6.7c-1.4-.5-2.6-1.7-3.2-3.1l.6-.7c.2-.3.3-.5.1-.9l-1.1-1.7Z" fill="currentColor" stroke="none" />
  </svg>
}

export function InstagramMark() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none" />
  </svg>
}

export default function TravelChat({ whatsapp }) {
  const href = whatsapp + '?text=' + encodeURIComponent('Hi Pro Besten Tours! I would like help planning a trip.')
  return <a className="whatsapp-launcher" href={href} aria-label="Chat with Pro Besten Tours on WhatsApp">
    <WhatsAppMark size={27} />
    <span>Chat on WhatsApp</span>
  </a>
}
