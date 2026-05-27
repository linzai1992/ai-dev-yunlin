'use client';

import Slide from './Slide';

export default function HowWeDidItSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[400px] h-[400px] bg-ticnote/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 标题 */}
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-8 md:mb-10 text-center">
          我们团队怎么做到的？
        </h1>
        
        {/* 内容 */}
        <div className="space-y-3 md:space-y-4 max-w-3xl w-full mb-8">
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote font-mono">01</span>
            <span className="text-white text-base md:text-xl">让AI参与<span className="text-ticnote font-bold">每一场会议</span>（语音 → 知识）</span>
          </div>
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote font-mono">02</span>
            <span className="text-white text-base md:text-xl">让AI写<span className="text-ticnote font-bold">每一行代码</span>（Agent → 产品）</span>
          </div>
        </div>
        
        {/* 工具展示 */}
        <div className="text-center mt-6">
          <p className="text-xl md:text-2xl text-white/60 mb-4">两个核心武器 ↓</p>
          <p className="text-xl md:text-3xl text-white">
            <span className="text-ticnote font-bold">TicNote</span>
            <span className="text-white/40 mx-2 text-lg">语音 Agent</span>
            <span className="text-white/60 mx-3">+</span>
            <span className="text-ticnote font-bold">CodeBanana</span>
            <span className="text-white/40 mx-2 text-lg">编程 Agent</span>
          </p>
        </div>

      </div>
    </Slide>
  );
}
