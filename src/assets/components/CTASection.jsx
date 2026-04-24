import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CTASection.css';

gsap.registerPlugin(ScrollTrigger);

const CTASection = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1, 
          start: "top top",
          end: "+=1500", 
        }
      });

      tl.to(containerRef.current, { 
        backgroundColor: "#111111", 
        duration: 2 
      })
      .fromTo(titleRef.current, 
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2, ease: "power2.out" },
        "<"
      )
      .fromTo(buttonRef.current, 
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 1.5, ease: "power3.out" },
        "-=0.5" 
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="cta-section" ref={containerRef}>
      <div className="cta-content">
        <h2 className="cta-title" ref={titleRef}>
          Ready to build?.
        </h2>
        <button className="cta-button" ref={buttonRef}>
          Start Project
        </button>
      </div>
    </section>
  );
};

export default CTASection;
