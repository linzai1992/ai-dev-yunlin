'use client';

import Slide from './Slide';

export default function SummarySlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[400px] h-[400px] bg-ticnote/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 标题 */}
        <h1 className="text-3xl md:text-6xl font-bold text-white mb-10 md:mb-12 text-center">
          AI 时代研发<span className="text-ticnote">三板斧</span>
        </h1>
        
        {/* 三板斧 */}
        <div className="space-y-4 md:space-y-6 max-w-3xl w-full">
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-5 bg-white/[0.02]">
            <span className="text-ticnote font-mono text-xl">01</span>
            <div>
              <div className="text-white text-lg md:text-xl font-semibold">
                让 AI 参与每一场会议
              </div>
              <div className="text-white/50 text-sm md:text-base mt-1">
                语音 → Context → Agent 自动理解和执行
              </div>
            </div>
          </div>
          
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-5 bg-white/[0.02]">
            <span className="text-ticnote font-mono text-xl">02</span>
            <div>
              <div className="text-white text-lg md:text-xl font-semibold">
                让 AI 写每一行代码
              </div>
              <div className="text-white/50 text-sm md:text-base mt-1">
                Coding Agent 主导执行，人负责审核和决策
              </div>
            </div>
          </div>
          
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-5 bg-white/[0.02]">
            <span className="text-ticnote font-mono text-xl">03</span>
            <div>
              <div className="text-white text-lg md:text-xl font-semibold">
                让知识沉淀在系统里，而不是个人脑子里
              </div>
              <div className="text-white/50 text-sm md:text-base mt-1">
                Skill.md + 项目体系 → 团队知识可复用、可迁移
              </div>
            </div>
          </div>
        </div>

      </div>
    </Slide>
  );
}
