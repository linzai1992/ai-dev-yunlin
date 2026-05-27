'use client';

import Slide from './Slide';
import Image from 'next/image';

export default function TicNoteWatchSlide() {
  return (
    <Slide className="relative w-full h-full bg-black">
      <Image
        src="/ticnotewatch.webp"
        alt="TicWatch"
        fill
        className="object-contain"
        priority
      />
    </Slide>
  );
}