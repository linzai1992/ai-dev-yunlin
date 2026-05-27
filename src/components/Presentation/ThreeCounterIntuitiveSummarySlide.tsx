'use client';

import Slide from './Slide';

export default function ThreeCounterIntuitiveSummarySlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[400px] h-[400px] bg-ticnote/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 标题 */}
        <h1 className="text-3xl md:text-6xl font-bold text-white mb-10 md:mb-12 text-center">
          三个<span className="text-ticnote">反直觉</span>总结
        </h1>
        
        {/* 三个反直觉内容 - 只有标题 */}
        <div className="space-y-4 md:space-y-6 max-w-3xl w-full">
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-5 bg-white/[0.02]">
            <span className="text-ticnote font-mono text-xl">01</span>
            <div className="text-white text-lg md:text-xl font-semibold">
              换Title比换工具重要
            </div>
          </div>
          
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-5 bg-white/[0.02]">
            <span className="text-ticnote font-mono text-xl">02</span>
            <div className="text-white text-lg md:text-xl font-semibold">
              AI取代的不是执行层，是中间商
            </div>
          </div>
          
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-5 bg-white/[0.02]">
            <span className="text-ticnote font-mono text-xl">03</span>
            <div className="text-white text-lg md:text-xl font-semibold">
              N个超级个体 ≠ 超级团队
            </div>
          </div>
        </div>

      </div>
    </Slide>
  );
}