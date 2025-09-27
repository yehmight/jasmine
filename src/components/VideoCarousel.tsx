import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";


interface CarouselSlide {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  location: string;
}

const slides: CarouselSlide[] = [
  {
    id: "1",
    image: "https://res.cloudinary.com/dq2uprz2q/image/upload/v1758921576/IMG-20250926-WA0008_jzzyib.jpg",
    title: "Luxury Party House",
    subtitle: "Luxury Stays, Redefined",
    location: "Ikorodu, Lagos"
  },
  {
    id: "2",
    image: "https://res.cloudinary.com/dq2uprz2q/image/upload/v1758922737/IMG-20250926-WA0091_bslwlp.jpg",
    title: "Explore WURA", 
    subtitle: "Your Comfort, Our Priority",
    location: "Ikorodu, Lagos"
  },
  {
    id: "3",
    image: "https://res.cloudinary.com/dq2uprz2q/image/upload/v1758922971/IMG-20250926-WA0048_tdtxjm.jpg",
    title: "Explore Akinola",
    subtitle: "Comfort & Style Combined",
    location: "Ikorodu, Lagos"
  },
  {
    id: "4",
    image: "https://res.cloudinary.com/dq2uprz2q/image/upload/v1758924447/IMG-20250926-WA0074_hh5xc2.jpg",
    title: "Explore Eyo",
    subtitle: "Elevated Luxury Living",
    location: "Ikorodu, Lagos"
  }
];

const VideoCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        nextSlide();
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [currentSlide, isPlaying]);

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setIsTransitioning(false);
    }, 150);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      setIsTransitioning(false);
    }, 150);
  };

  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentSlide) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setIsTransitioning(false);
    }, 150);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Background Slides */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            {/* Video-like overlay effects */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>
        ))}
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-white space-y-6">
              <div className={`transform transition-all duration-700 ${
                isTransitioning ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100"
              }`}>
                <div className="text-accent font-semibold text-lg mb-2">
                  {slides[currentSlide].location}
                </div>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
                  {slides[currentSlide].title}
                </h1>
                <p className="text-xl md:text-2xl text-white/90 mb-8">
                  {slides[currentSlide].subtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                   
                     <Button 
                                  size="lg" 
                                  variant="accent" 
                                  className="px-8 py-4 h-auto text-lg"
                                  onClick={() => document.getElementById('search')?.scrollIntoView({ behavior: 'smooth' })}
                                >
                                  Browse Apartments
                    </Button>
                 
                </div>
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="flex justify-center lg:justify-end">
              <div className="bg-black/20 backdrop-blur rounded-2xl p-6 space-y-4">
                {/* Slide Indicators */}
                <div className="flex justify-center space-x-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentSlide
                          ? "bg-accent scale-125"
                          : "bg-white/40 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>

                {/* Navigation Controls */}
                <div className="flex items-center justify-center space-x-4">
                  {/* <Button
                    variant="ghost"
                    size="icon"
                    onClick={prevSlide}
                    className="text-white hover:bg-white/20 rounded-full"
                    disabled={isTransitioning}
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={togglePlayPause}
                    className="text-white hover:bg-white/20 rounded-full"
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6" />
                    )}
                  </Button> */}

                  {/* <Button
                    variant="ghost"
                    size="icon"
                    onClick={nextSlide}
                    className="text-white hover:bg-white/20 rounded-full"
                    disabled={isTransitioning}
                  >
                    <ChevronRight className="w-6 h-6" />
                  </Button> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="bg-white/20 h-1">
          <div
            className={`bg-accent h-full transition-all duration-300 ${
              isPlaying ? "animate-pulse" : ""
            }`}
            style={{
              width: `${((currentSlide + 1) / slides.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default VideoCarousel;