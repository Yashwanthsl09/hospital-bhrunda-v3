import { useEffect, useState } from "react";

const images = [
  { src: "/h1.avif", title: "Your Health, Our Priority", subtitle: "Quality healthcare with care and compassion" },
  { src: "/h2.avif", title: "Expert Medical Professionals", subtitle: "Advanced medical care from experienced specialists" },
  { src: "/h3.jpg", title: "Emergency Care, Anytime", subtitle: "Quick response when every second matters" },
  { src: "/h4.jpg", title: "Advanced Healthcare Services", subtitle: "Modern facilities for better patient care" },
];

export default function DashboardHero() {
  const [current, setCurrent] = useState(0);

  // next picture every 3 seconds, then back to the first
  useEffect(() => {
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % images.length), 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-64 overflow-hidden rounded-3xl shadow-xl md:h-96">
      <div className="flex h-full transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${current * 100}%)` }}>
        {images.map((image) => (
          <div key={image.src} className="relative h-full w-full shrink-0">
            <img src={image.src} alt={image.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 flex flex-col justify-center bg-gradient-to-r from-[#06202f]/90 to-transparent p-6 text-white md:p-12">
              <span className="text-xs font-semibold tracking-widest text-teal-300">HEALTHCARE MANAGEMENT SYSTEM</span>
              <h2 className="mt-2 max-w-md text-2xl font-bold md:text-4xl">{image.title}</h2>
              <p className="mt-2 max-w-sm text-sm md:text-base">{image.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-3 left-0 flex w-full justify-center gap-2">
        {images.map((image, index) => (
          <button key={image.src} type="button" aria-label={`Slide ${index + 1}`} onClick={() => setCurrent(index)}
            className={`h-2 cursor-pointer rounded-full ${index === current ? "w-8 bg-white" : "w-2 bg-white/50"}`} />
        ))}
      </div>
    </div>
  );
}
