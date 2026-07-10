import React from 'react';
import { Heart } from 'lucide-react';
import Button from '../atoms/Button';

export default function HeroCarousel({ slides, activeSlide, setActiveSlide, triggerDonation }) {
  const parseTitle = (title) => {
    if (!title) return '';

    // 1. Check if curly braces {...} are present for custom highlighting
    const braceMatch = title.match(/^(.*?)\{(.*?)\}(.*)$/);
    if (braceMatch) {
      return (
        <>
          {braceMatch[1]}
          <span className="heroTitleHighlight">{braceMatch[2]}</span>
          {braceMatch[3]}
        </>
      );
    }

    // 2. Check if square brackets [...] are present
    const bracketMatch = title.match(/^(.*?)\[(.*?)\](.*)$/);
    if (bracketMatch) {
      return (
        <>
          {bracketMatch[1]}
          <span className="heroTitleHighlight">{bracketMatch[2]}</span>
          {bracketMatch[3]}
        </>
      );
    }

    // 3. Check if pipe symbol | is present
    const parts = title.split('|');
    if (parts.length > 1) {
      return (
        <>
          {parts[0]} <span className="heroTitleHighlight">{parts[1]}</span>
        </>
      );
    }

    // 4. Default smart fallback: split the sentence and highlight the second half
    const words = title.trim().split(/\s+/);
    if (words.length > 2) {
      // For a 4-word title like "Feed a Hungry Child", splitIndex is 2.
      // For "Feed Sick & Abandoned Stray Cows" (6 words), splitIndex is 3.
      const splitIndex = Math.ceil(words.length / 2);
      const firstPart = words.slice(0, splitIndex).join(' ');
      const secondPart = words.slice(splitIndex).join(' ');
      return (
        <>
          {firstPart} <span className="heroTitleHighlight">{secondPart}</span>
        </>
      );
    }

    return title;
  };

  return (
    <section className="hero">
      {slides.map((slide, index) => (
        <div
          key={slide.campaignId}
          className={`heroSlide ${index === activeSlide ? 'heroSlideActive' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="heroOverlay" />
          <div className="container">
            <div className="heroContent">
              <h1 className="heroTitle">{parseTitle(slide.title)}</h1>
              <p className="heroText">{slide.text}</p>
              <Button
                variant="primary"
                size="lg"
                onClick={() => triggerDonation(slide.title, slide.campaignId)}
              >
                {slide.btnText} <Heart size={16} fill="currentColor" />
              </Button>
            </div>
          </div>
        </div>
      ))}
      
      <div className="heroControls">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`heroDot ${index === activeSlide ? 'heroDotActive' : ''}`}
            onClick={() => setActiveSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
