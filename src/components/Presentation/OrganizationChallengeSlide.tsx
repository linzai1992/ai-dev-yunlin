'use client';

import Slide from './Slide';

export default function OrganizationChallengeSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[400px] h-[400px] bg-ticnote/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 标题 */}
        <h1 className="text-3xl md:text-6xl font-bold text-white mb-8 md:mb-10 text-center">
          研发模式<span className="text-ticnote">正在巨变</span>
        </h1>
        
        {/* 对比 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full mb-8">
          {/* 传统 */}
          <div className="border border-white/20 rounded-xl p-5 bg-white/[0.02]">
            <div className="text-white/40 text-sm font-mono mb-3">传统研发</div>
            <div className="space-y-2 text-white/70 text-base md:text-lg">
              <p>📄 写 PRD → 画设计稿 → 排期开发</p>
              <p>👥 产品、设计、前端、后端、测试各司其职</p>
              <p>⏱️ 一个功能从想法到上线 = <span className="text-white font-semibold">几周</span></p>
            </div>
          </div>
          
          {/* AI 研发 */}
          <div className="border border-ticnote/40 rounded-xl p-5 bg-ticnote/[0.03]">
            <div className="text-ticnote text-sm font-mono mb-3">AI 时代研发</div>
            <div className="space-y-2 text-white text-base md:text-lg">
              <p>💬 开个会 → AI 生成需求 → Agent 写代码</p>
              <p>🧑 一个人 + 多个 AI Agent 协作</p>
              <p>⚡ 一个功能从想法到上线 = <span className="text-ticnote font-bold">几小时</span></p>
            </div>
          </div>
        </div>
        
        {/* 核心问题 */}
        <div className="text-center mt-4">
          <span className="font-semibold text-white/60 text-xl md:text-2xl">作为研发人，我亲历了这个转变 →</span>
        </div>

      </div>
    </Slide>
  );
}
