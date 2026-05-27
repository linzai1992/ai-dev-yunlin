'use client';

import Slide from './Slide';
import Image from 'next/image';

export default function Phase2Slide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] right-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-[400px] h-[400px] bg-ticnote/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-4 md:px-16">
        
        
        {/* 标题区域 */}
        <div className="mb-6 md:mb-8 text-center">
          <div className="mb-3 md:mb-4">
            <h1 className="text-2xl md:text-6xl font-bold text-white">
              团队<span className="text-ticnote">AI 共生期</span>
            </h1>
          </div>
          <div>
            <p className="text-xl md:text-3xl text-ticnote font-semibold mb-1 md:mb-2">
              Context is ALL you need
            </p>
            <p className="text-sm md:text-lg text-white">
              数据在哪里，智能就在哪里
            </p>
          </div>
        </div>

        {/* TicNote 功能图 */}
        <div className="max-w-4xl mx-auto w-full">
          <div className="relative rounded-xl overflow-hidden border border-ticnote/30 bg-white/[0.02]">
            <Image
              src="/images/img_05_features.png"
              alt="TicNote 四大功能"
              width={1200}
              height={800}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>

      </div>
    </Slide>
  );
}
