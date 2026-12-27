'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { mount } from './motion';
import './motion.css';
import './stories.css';
import './journal.css';
import './sections.css';

// The page and all links are already present on the server. The controller renders nothing.
export default function MotionLayer() {
  const route = usePathname();
  useEffect(() => {
    const node = document.querySelector('#main-content > .in-site, #main-content > .tb-front');
    if (node instanceof HTMLElement) return mount(node);
  }, [route]);
  return null;
}

