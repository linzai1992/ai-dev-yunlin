'use client';

import Slide from './Slide';

export default function EquationSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-4 md:px-8">
        
        {/* 公式展示 - 手机端更小字体 */}
        <div className="flex flex-col gap-4 md:gap-8 text-xl md:text-5xl lg:text-7xl font-bold font-mono">
          
          {/* 第一行: 1个人 = 100人 */}
          <div className="flex items-baseline justify-center">
            <span className="text-ticnote">1</span>
            <span className="text-white">&nbsp;个人</span>
            <span className="text-white/40 mx-2 md:mx-6">=</span>
            <span className="text-ticnote">100</span>
            <span className="text-white">&nbsp;人</span>
          </div>

          {/* 第二行: 10个人 = 200人？ */}
          <div className="flex items-baseline justify-center">
            <span className="text-ticnote">10</span>
            <span className="text-white">&nbsp;个人</span>
            <span className="text-white/40 mx-2 md:mx-6">=</span>
            <span className="text-ticnote">200</span>
            <span className="text-white">&nbsp;人</span>
            <span className="text-ticnote">？</span>
          </div>

        </div>

      </div>
    </Slide>
  );
}
