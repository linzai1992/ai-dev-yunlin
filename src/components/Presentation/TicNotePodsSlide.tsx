'use client';

import Slide from './Slide';
import Image from 'next/image';

export default function TicNotePodsSlide() {
  return (
    <Slide className="relative w-full h-full bg-black">
      <Image
        src="/ticnotepods.webp"
        alt="TicPods"
        fill
        className="object-contain"
        priority
      />
    </Slide>
  );
}