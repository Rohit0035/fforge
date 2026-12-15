"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";

const GSAPAnimations = () => {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      // Fade Up
      gsap.utils.toArray(".gsap-fade-up").forEach((el) => {
        gsap.fromTo(
          el,
          {
            y: 60,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
          }
        );
      });

      // Fade Left
      gsap.utils.toArray(".gsap-fade-left").forEach((el) => {
        gsap.fromTo(
          el,
          {
            x: -60,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
          }
        );
      });

      // Fade Right
      gsap.utils.toArray(".gsap-fade-right").forEach((el) => {
        gsap.fromTo(
          el,
          {
            x: 60,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
          }
        );
      });

      // Floating
      gsap.utils.toArray(".gsap-float").forEach((el) => {
        gsap.to(el, {
          y: -15,
          duration: 2,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });

      // Continuous Move
      gsap.utils.toArray(".gsap-move").forEach((el) => {
        gsap.to(el, {
          x: 100,
          duration: 4,
          ease: "none",
          repeat: -1,
          yoyo: true,
        });
      });

      // Blink
      gsap.utils.toArray(".gsap-blink").forEach((el) => {
        gsap.to(el, {
          opacity: 0.2,
          duration: 0.8,
          ease: "power1.inOut",
          repeat: -1,
          yoyo: true,
        });
      });

      

    });

    return () => ctx.revert();
  }, []);

  return null;
};

export default GSAPAnimations;
