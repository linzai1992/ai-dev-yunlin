'use client';

import Slide from './Slide';
import { useEffect, useRef } from 'react';

export default function TicNoteCloudVideoSlide() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Function to play video when slide becomes active
    const playWhenActive = () => {
      const slideElement = videoRef.current?.closest('.swiper-slide');
      if (slideElement?.classList.contains('swiper-slide-active')) {
        // This slide is now active, start playing
        if (videoRef.current) {
          videoRef.current.currentTime = 0; // Reset to beginning
          videoRef.current.play().catch(e => {
            console.log('Autoplay blocked, will play on next interaction');
          });
        }
      }
    };

    // Check visibility on mount and when slide changes
    const checkAndPlay = () => {
      setTimeout(playWhenActive, 100); // Small delay to ensure slide transition complete
    };

    // Initial check
    checkAndPlay();

    // Listen for slide change events
    const observer = new MutationObserver(() => {
      checkAndPlay();
    });

    const slideContainer = document.querySelector('.swiper-wrapper');
    if (slideContainer) {
      observer.observe(slideContainer, {
        attributes: true,
        subtree: true,
        attributeFilter: ['class']
      });
    }

    // Clean up
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <Slide className="relative w-full h-full bg-black flex items-center justify-center">
      <video
        ref={videoRef}
        className="w-full h-full object-contain"
        controls
        loop
        playsInline
      >
        <source src="/videoGIF/TicNoteCloud.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </Slide>
  );
}