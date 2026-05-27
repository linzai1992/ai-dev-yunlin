'use client';

import Slide from './Slide';
import Image from 'next/image';

export default function TicNoteLiteSlide() {
  return (
    <Slide className="relative w-full h-full bg-black">
      <Image
        src="/ticnotelite.webp"
        alt="TicNote Lite"
        fill
        className="object-contain"
        priority
      />
    </Slide>
  );
}