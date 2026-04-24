import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import './HeroSection.css';

export default function HeroSection() {
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const subtitleRef = useRef(null);
  
  const box1Ref = useRef(null);
  const box2Ref = useRef(null);
  const box3Ref = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { duration: 1, ease: "power2.out" },
      });

      tl.from(headingRef.current, { y: 50, opacity: 0 });
      
      tl.from(subtitleRef.current, { opacity: 0 }, "-=0.5");

      tl.from(box1Ref.current, { x: -200, opacity: 0 }, "-=0.5");
      tl.from(box2Ref.current, { y: -200, opacity: 0 }, "-=0.5");
      tl.from(box3Ref.current, { x: 200, opacity: 0 }, "-=0.5");

      tl.to([box1Ref.current, box2Ref.current, box3Ref.current], {
        rotation: 360,
        y: -30,
        duration: 1,
        stagger: 0.2,
      }).to([box1Ref.current, box2Ref.current, box3Ref.current], {
        y: 0,
        duration: 0.5,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-section" ref={containerRef}>
      <div className="hero-content">
        <h1 className="hero-heading" ref={headingRef}>Animate Your Ideas</h1>
        <p className="hero-subtitle" ref={subtitleRef}>Create Immersive experiences with GSAP</p>
      </div>

      <div className="boxes-container">
        <div ref={box1Ref} className="decorative-box red-box"></div>
        <div ref={box2Ref} className="decorative-box blue-box"></div>
        <div ref={box3Ref} className="decorative-box green-box"></div>
      </div>
    </section>
  );
}
