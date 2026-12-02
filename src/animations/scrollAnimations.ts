import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations() {
  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
      gsap.fromTo(
        element,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        },
      );
    });
    gsap.fromTo(
      ".hero-word",
      { yPercent: 115, rotate: 2 },
      {
        yPercent: 0,
        rotate: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power4.out",
        delay: 0.18,
      },
    );
    gsap.fromTo(
      ".hero-side-note",
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.8,
        stagger: 0.12,
      },
    );
  });
  return () => ctx.revert();
}
