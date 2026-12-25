
import { useEffect, useState } from "react";
import "./DashboardHero.css";

const images = [
  {
    src: "/h1.avif",
    title: "Your Health, Our Priority",
    subtitle: "Quality healthcare with care and compassion",
  },
  {
    src: "/h2.avif",
    title: "Expert Medical Professionals",
    subtitle: "Advanced medical care from experienced specialists",
  },
  {
    src: "/h3.jpg",
    title: "Emergency Care, Anytime",
    subtitle: "Quick response when every second matters",
  },
  {
    src: "/h4.jpg",
    title: "Advanced Healthcare Services",
    subtitle: "Modern facilities for better patient care",
  },
];

export default function DashboardHero() {
  const [current, setCurrent] = useState(0);
  const [animate, setAnimate] = useState(true);

  const sliderImages = [...images, images[0]];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => prev + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleTransitionEnd = () => {
    if (current === images.length) {
      setAnimate(false);
      setCurrent(0);
    }
  };

  useEffect(() => {
    if (!animate) {
      const frame = requestAnimationFrame(() => {
        setAnimate(true);
      });

      return () => cancelAnimationFrame(frame);
    }
  }, [animate]);

  return (
    <div className="dashboard-hero">

      <div
        className="dashboard-hero-track"
        onTransitionEnd={handleTransitionEnd}
        style={{
          transform: `translateX(-${current * 100}%)`,
          transition: animate
            ? "transform 700ms ease-in-out"
            : "none",
        }}
      >
        {sliderImages.map((image, index) => (
          <div className="dashboard-hero-slide" key={index}>

            <img
              src={image.src}
  alt={image.title}
  loading="eager"
  decoding="async"
  fetchPriority="high"
  style={{
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center",
    filter: "none",
    imageRendering: "auto",
  }}
            />

            <div className="dashboard-hero-overlay">
              <div className="dashboard-hero-content">

                <span className="hero-tag">
                  HEALTHCARE MANAGEMENT SYSTEM
                </span>

                <h2>{image.title}</h2>

                <p>{image.subtitle}</p>

              </div>
            </div>

          </div>
        ))}
      </div>

      <div className="hero-indicators">
        {images.map((image, index) => (
          <span
            key={image.src}
            className={
              (current % images.length) === index
                ? "active"
                : ""
            }
          />
        ))}
      </div>

    </div>
  );
}
