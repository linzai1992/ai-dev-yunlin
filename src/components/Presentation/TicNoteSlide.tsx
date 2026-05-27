'use client';

import Slide from './Slide';
import Image from 'next/image';

export default function TicNoteSlide() {
  return (
    <Slide className="relative w-full h-full bg-black">
      <Image
        src="/ticnote.webp"
        alt="TicNote"
        fill
        className="object-contain"
        priority
      />
    </Slide>
  );
}