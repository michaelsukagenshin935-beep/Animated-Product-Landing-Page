import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './GallerySection.css';
import imgDesign from '../images/design.png';
import imgDevelop from '../images/develop.png';
import imgAnimate from '../images/animate.png';
import imgDeliver from '../images/deliver.png';

gsap.registerPlugin(ScrollTrigger);

const GallerySection = () => {
  const containerRef = useRef(null);
  const panelsRef = useRef([]);
  panelsRef.current = [];

  const addToPanels = (el) => {
    if (el && !panelsRef.current.includes(el)) {
      panelsRef.current.push(el);
    }
  };

  const galleryItems = [
    { title: "Design", desc: "Crafting beautiful interfaces that engage.", image: imgDesign },
    { title: "Develop", desc: "Building robust architectures for scale.", image: imgDevelop },
    { title: "Animate", desc: "Bringing static pages to life with motion.", image: imgAnimate },
    { title: "Deliver", desc: "Ship fast and maintain high quality.", image: imgDeliver }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      const slideTween = gsap.to(panelsRef.current, {
        xPercent: -100 * (panelsRef.current.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (panelsRef.current.length - 1),
          end: () => "+=" + containerRef.current.offsetWidth * panelsRef.current.length
        }
      });

      panelsRef.current.forEach((panel, i) => {
        const textWrapper = panel.querySelector('.panel-content');
        
        if (i !== 0) {
          gsap.from(textWrapper, {
            opacity: 0,
            y: 50,
            duration: 0.5,
            scrollTrigger: {
              trigger: panel,
              containerAnimation: slideTween,
              start: "left center", 
              toggleActions: "play none none reverse"
            }
          });
        }

        if (i === panelsRef.current.length - 1) {
          const imageWrapper = panel.querySelector('.image-wrapper');
          gsap.to(imageWrapper, {
            scale: 1.05,
            scrollTrigger: {
              trigger: panel,
              containerAnimation: slideTween,
              start: "left center",
              scrub: true
            }
          });
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="gallery-section" ref={containerRef}>
      <div className="gallery-container">
        {galleryItems.map((item, index) => (
          <div key={index} className="panel" ref={addToPanels}>
            <div className="panel-content">
              <h2 className="panel-title">{item.title}</h2>
              <div className="image-wrapper">
                <img src={item.image} alt={item.title} className="gallery-image" />
              </div>
              <p className="panel-desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
