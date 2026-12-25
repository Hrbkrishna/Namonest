
import { useEffect, useRef } from "react";
import "./BrandCarousel.css";

const brands = [
  {
    name: "boAt",
    image:
      "https://i.pinimg.com/736x/bb/3b/65/bb3b652bd3fdb5957181aeaf2a60c529.jpg",
  },
  {
    name: "PHILIPS",
    image:
      "https://1000logos.net/wp-content/uploads/2017/05/Phillips-Logo-2008.png",
  },
  {
    name: "pTron",
    image:
      "https://etimg.etb2bimg.com/thumb/msid-91318133,width-1600,height-900,resizemode-4/.jpg",
  },
  {
    name: "Crompton",
    image:
      "https://images.seeklogo.com/logo-png/38/2/crompton-logo-png_seeklogo-387038.png",
  },
  {
    name: "Milton",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz_d-nmFJx5cPtSW7vqUBTKWPQSa77woBTEtM_DuvCSqg0WdUJFvv-7xf1&s=10",
  },
  {
    name: "USHA",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/USHA_Logo.pdf/page1-1920px-USHA_Logo.pdf.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",
  },
  {
    name: "Ajanta",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw4MmtRAlUbmO2H2-horVmU1_5XOv5UJ6-skbe-OxRG2ntLdxv09uYBTE&s=10",
  },
  { name: "Prestige" },
  { name: "Sleepwell" },
];

const repeatedBrands = [...brands, ...brands];

export default function BrandCarousel() {
  const sliderRef = useRef(null);
  const paused = useRef(false);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let frame;
    let previousTime = 0;

    const speed = 30;

    const animate = (time) => {
      if (!previousTime) previousTime = time;

      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;

      if (!paused.current) {
        slider.scrollLeft += speed * delta;

        const halfWidth = slider.scrollWidth / 2;

        if (slider.scrollLeft >= halfWidth) {
          slider.scrollLeft -= halfWidth;
        }
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className="brand-slider"
      ref={sliderRef}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onTouchStart={() => (paused.current = true)}
      onTouchEnd={() => (paused.current = false)}
      aria-label="Top brands"
    >
      {repeatedBrands.map((brand, index) => (
        <div className="brand-card" key={`${brand.name}-${index}`}>
          {brand.image ? (
            <img
              src={brand.image}
              alt={`${brand.name} logo`}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.parentElement.classList.add(
                  "brand-image-error"
                );
              }}
            />
          ) : null}

          <span className={`brand-name brand-${brand.name.toLowerCase()}`}>
            {brand.name}
          </span>
        </div>
      ))}
    </div>
  );
}
