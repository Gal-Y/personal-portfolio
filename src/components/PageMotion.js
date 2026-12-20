import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion';
import { FaArrowUp } from 'react-icons/fa';

export function ActiveMark({ group }) {
  const reduced = useReducedMotion();
  return <motion.span aria-hidden="true" className="active-mark"
    layoutId={reduced ? undefined : group}
    transition={{ duration: .28, ease: [.22, 1, .36, 1] }}
  />;
}

// Keep content visible when scripting, observation or animation is unavailable.
export function usePageReveals(main, pathname) {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px 12px 0px' });
    main.current.querySelectorAll('.feature, .history > div, .hobbies li, .entries section, .note, .study h2')
      .forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [main, pathname, reduced]);
}

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  return <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />;
};

export const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 520);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          className="back-to-top"
          aria-label="Back to top"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          onClick={handleClick}
          whileHover={prefersReducedMotion ? undefined : { y: -3 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
        >
          <FaArrowUp aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
