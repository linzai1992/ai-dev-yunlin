'use client';

import Slide from './Slide';

export default function SoulQuestionSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[400px] h-[400px] bg-ticnote/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 标题 */}
        <h1 className="text-3xl md:text-6xl font-bold text-white mb-8 md:mb-10 text-center">
          💭 研发人的<span className="text-ticnote">灵魂</span>拷问
        </h1>
        
        {/* 主问题 */}
        <div className="space-y-3 md:space-y-4 max-w-3xl w-full mb-8 md:mb-10">
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote font-mono">01</span>
            <span className="text-white text-base md:text-xl">当 AI Agent 能写出比你更好的代码</span>
          </div>
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote font-mono">02</span>
            <span className="text-white text-base md:text-xl">当从想法到产品只需要几个小时</span>
          </div>
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote font-mono">03</span>
            <span className="text-white text-base md:text-xl">当传统研发流程成为瓶颈而不是保障</span>
          </div>
        </div>
        
        {/* 核心问题 */}
        <div className="text-center">
          <span className="font-semibold text-ticnote text-2xl md:text-4xl">研发人的价值在哪里？</span>
        </div>

      </div>
    </Slide>
  );
}
