import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './FeaturesSection.css';

gsap.registerPlugin(ScrollTrigger);

const FeaturesSection = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  const features = [
    { title: "Velocity", desc: "Experience unmatched speed with optimized rendering flows." },
    { title: "Precision", desc: "Complete control over every micro-interaction and state." },
    { title: "Imagination", desc: "Pushing boundaries of what is possible on the web canvas." }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(cardsRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%", 
          toggleActions: "play none none none" 
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="features-section-clean" ref={containerRef}>
      <h2 className="features-heading-clean">Core Principles</h2>
      <div className="features-container-clean">
        {features.map((item, index) => (
          <div 
            key={index} 
            className="feature-card-clean" 
            ref={(el) => (cardsRef.current[index] = el)}
          >
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
