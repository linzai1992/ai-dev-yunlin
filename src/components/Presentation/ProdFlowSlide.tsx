'use client';

import Slide from './Slide';
import Image from 'next/image';

export default function ProdFlowSlide() {
  return (
    <Slide className="relative w-full h-full bg-black">
      <Image
        src="/prodflow.webp"
        alt="Product Flow"
        fill
        className="object-contain"
        priority
      />
    </Slide>
  );
}