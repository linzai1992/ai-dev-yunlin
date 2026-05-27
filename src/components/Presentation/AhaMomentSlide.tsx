'use client';

import Slide from './Slide';

export default function AhaMomentSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
        {/* 标题居中 */}
        <h1 className="text-4xl md:text-7xl font-bold text-white text-center leading-tight">
          我的<span className="text-ticnote">顿悟时刻</span>
        </h1>
      </div>
    </Slide>
  );
}
