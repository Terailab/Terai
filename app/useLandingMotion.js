import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const motion = "(prefers-reduced-motion: no-preference)";

export function useLandingMotion(main, tab) {
  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger, useGSAP);
      const root = main.current;
      const select = gsap.utils.selector(root);
      const media = gsap.matchMedia();

      media.add(motion, () => {
        const distance = () => (root.clientWidth < 768 ? 12 : 24);
        if (window.scrollY === 0 && !location.hash) {
          gsap.from(select(".hero .eyebrow, .hero h1, .hero-copy, .hero-art"), {
            y: distance(),
            opacity: 0.45,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }

        // Leave content visible until it enters the viewport, including deep links.
        const items = select(
          ".section-head, .lab-item, .product-grid > *, .lesson, .news, .service, .process, .contact-grid > *",
        );
        const belowFold = items.filter(
          (el) => el.getBoundingClientRect().top >= window.innerHeight,
        );
        for (const el of belowFold) {
          gsap.from(el, {
            scrollTrigger: { trigger: el, start: "top 98%", once: true },
            immediateRender: false,
            y: distance,
            opacity: 0.2,
            duration: 0.56,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }
      });

      media.add(motion + " and (hover: hover) and (pointer: fine)", () => {
        const art = root.querySelector(".hero-art");
        const structure = art.querySelector(".structure");
        const options = { duration: 0.55, ease: "power3.out" };
        const tilt = gsap.quickTo(structure, "rotationX", options);
        const turn = gsap.quickTo(structure, "rotationY", options);
        function move(event) {
          const rect = art.getBoundingClientRect();
          tilt((0.5 - (event.clientY - rect.top) / rect.height) * 18);
          turn(((event.clientX - rect.left) / rect.width - 0.5) * 28);
        }
        function reset() {
          tilt(0);
          turn(0);
        }
        art.addEventListener("pointermove", move);
        art.addEventListener("pointerleave", reset);
        return () => {
          art.removeEventListener("pointermove", move);
          art.removeEventListener("pointerleave", reset);
        };
      });
      return () => media.revert();
    },
    { scope: main },
  );

  useGSAP(
    () => {
      if (!window.matchMedia(motion).matches) return;
      const report = tab === "report";
      const elements = main.current.querySelectorAll(
        report ? "#pocket-report .bar" : "#pocket-chat > *",
      );
      gsap.from(elements, {
        ...(report
          ? { scaleY: 0, transformOrigin: "center bottom" }
          : { y: 8, opacity: 0.4 }),
        stagger: 0.045,
        duration: 0.38,
        ease: "power2.out",
        clearProps: "transform,transformOrigin,opacity",
      });
    },
    { scope: main, dependencies: [tab], revertOnUpdate: true },
  );
}
