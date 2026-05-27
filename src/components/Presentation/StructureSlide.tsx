'use client';

import Slide from './Slide';
import { Code, MessageCircle } from 'lucide-react';

export default function StructureSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 页面标题 */}
        <div className="text-center mb-6 md:mb-10">
          <h1 className="text-3xl md:text-5xl font-bold text-white">
            换<span className="text-ticnote">Title</span> 比换<span className="text-ticnote">工具</span>更有效
          </h1>
          <p className="text-base md:text-xl text-white/50 mt-3 italic">
            Change the Title, Change the Culture
          </p>
        </div>

        {/* 核心内容 - 两个角色 */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-16 mb-6 md:mb-10">
          
          {/* 全栈工程师 */}
          <div className="flex flex-col items-center">
            <div className="mb-4 p-6 md:p-8 border-2 border-white/30 rounded-2xl bg-white/5">
              <Code className="w-12 h-12 md:w-16 md:h-16 text-white" />
            </div>
            <span className="text-2xl md:text-4xl font-semibold text-white">
              全栈工程师
            </span>
            <span className="text-sm md:text-base text-white/40 mt-2">
              AI 负责执行，人负责架构
            </span>
          </div>

          {/* 加号 */}
          <div className="text-4xl md:text-5xl font-light text-white/40">+</div>

          {/* 人类沟通师 */}
          <div className="flex flex-col items-center">
            <div className="mb-4 p-6 md:p-8 border-2 border-white/30 rounded-2xl bg-white/5">
              <MessageCircle className="w-12 h-12 md:w-16 md:h-16 text-white" />
            </div>
            <span className="text-2xl md:text-4xl font-semibold text-white">
              人类沟通师
            </span>
            <span className="text-sm md:text-base text-white/40 mt-2">
              AI 负责分析，人负责共情
            </span>
          </div>

        </div>

        {/* 底部洞察 */}
        <div className="text-center border-t border-white/10 pt-4 md:pt-6 max-w-2xl">
          <p className="text-base md:text-lg text-white/60">
            不是给团队买更多 AI 工具，而是<span className="text-ticnote font-semibold">重新定义每个人的角色</span>
          </p>
        </div>

      </div>
    </Slide>
  );
}
