'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -70px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                (entry.target as HTMLElement).style.opacity = '1';
                (entry.target as HTMLElement).style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    setTimeout(() => {
        const fadeElements = document.querySelectorAll('.fade-in');
        fadeElements.forEach(el => {
            (el as HTMLElement).style.opacity = '0';
            (el as HTMLElement).style.transform = 'translateY(30px)';
            (el as HTMLElement).style.transition = 'opacity 1.2s cubic-bezier(0.2, 0.8, 0.2, 1), transform 1.2s cubic-bezier(0.2, 0.8, 0.2, 1)';
            observer.observe(el);
        });
        
        const hero = document.querySelector('.hero') || document.querySelector('section:first-of-type');
        if (hero) {
            hero.addEventListener('mousemove', (e: Event) => {
                const mouseEvent = e as MouseEvent;
                const x = mouseEvent.clientX / window.innerWidth;
                const y = mouseEvent.clientY / window.innerHeight;
                
                const particles = document.querySelector('.particles') as HTMLElement;
                if(particles) {
                    particles.style.transform = `translate(${x * -20}px, ${y * -20}px)`;
                }
            });
        }
    }, 100);

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
