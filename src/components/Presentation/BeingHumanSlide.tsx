'use client';

import Slide from './Slide';

export default function BeingHumanSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[30%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-8 md:px-16">
        
        {/* 主标题 */}
        <h1 className="text-5xl md:text-8xl font-bold text-white mb-16">
          Being <span className="text-ticnote">Human</span>
        </h1>
        
        {/* 核心信息 */}
        <div className="flex items-center gap-12 text-2xl md:text-3xl">
          <div className="text-center border border-ticnote/30 rounded-xl p-6 bg-white/[0.02]">
            <div className="text-ticnote font-semibold mb-2">AI</div>
            <div className="text-white/60">负责执行</div>
          </div>
          
          <div className="text-ticnote/40 text-4xl">|</div>
          
          <div className="text-center border border-ticnote/30 rounded-xl p-6 bg-white/[0.02]">
            <div className="text-ticnote font-semibold mb-2">人类</div>
            <div className="text-white/60">赋予意义</div>
          </div>
        </div>
        
      </div>
    </Slide>
  );
}
