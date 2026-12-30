import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../utils/motion.js';

const SCROLL_TIME_MS = 450;

/** The id of a service card's HTML element. */
export function getServiceCardId(serviceId) {
  return `service-${serviceId}`;
}

/** Tracks which service cards are open and which one is briefly highlighted. */
export function useServiceCards() {
  const [openIds, setOpenIds] = useState([]);
  const [highlightedId, setHighlightedId] = useState(null);
  const highlightTimer = useRef(null);

  useEffect(() => () => clearTimeout(highlightTimer.current), []);

  function toggleCard(id) {
    setOpenIds((current) =>
      current.includes(id) ? current.filter((openId) => openId !== id) : [...current, id],
    );
  }

  /** Opens a card, scrolls to it, then highlights it once the scroll has settled. */
  function revealCard(id) {
    setOpenIds((current) => (current.includes(id) ? current : [...current, id]));
    document.getElementById(getServiceCardId(id)).scrollIntoView({ block: 'center' });

    setHighlightedId(null);
    clearTimeout(highlightTimer.current);
    highlightTimer.current = setTimeout(
      () => setHighlightedId(id),
      prefersReducedMotion ? 0 : SCROLL_TIME_MS,
    );
  }

  return { openIds, highlightedId, toggleCard, revealCard };
}
