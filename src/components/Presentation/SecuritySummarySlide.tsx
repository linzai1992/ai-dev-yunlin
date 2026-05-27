'use client';

import Slide from './Slide';

export default function SecuritySummarySlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-4 sm:px-8 md:px-20 py-4 sm:py-6">
        
        {/* 主内容 */}
        <div className="text-center max-w-4xl">
          
          {/* 标题 */}
          <p className="text-sm sm:text-lg md:text-2xl text-white mb-4 sm:mb-6 md:mb-8">所以，答案不是</p>
          
          {/* 对比 */}
          <div className="mb-6 sm:mb-8 md:mb-10">
            <h1 className="text-xl sm:text-3xl md:text-5xl font-bold text-white/50 mb-3 sm:mb-4 md:mb-6 line-through decoration-white/30">
              限制AI看什么
            </h1>
            <p className="text-sm sm:text-lg md:text-2xl text-white mb-3 sm:mb-4 md:mb-6">而是</p>
            <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold text-white">
              限制AI<span className="text-ticnote">输出</span>什么<span className="text-ticnote">给谁</span>
            </h1>
          </div>

          {/* 四层防护回顾 */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-5 mb-6 sm:mb-8 md:mb-10 flex-wrap">
            <div className="border border-ticnote/50 rounded-lg px-2 sm:px-3 md:px-4 py-1 sm:py-2 bg-white/[0.03]">
              <span className="text-xs sm:text-sm md:text-base text-white">1. System Prompt</span>
            </div>
            <span className="text-ticnote text-base sm:text-lg md:text-xl">+</span>
            <div className="border border-ticnote/50 rounded-lg px-2 sm:px-3 md:px-4 py-1 sm:py-2 bg-white/[0.03]">
              <span className="text-xs sm:text-sm md:text-base text-white">2. 出口过滤</span>
            </div>
            <span className="text-ticnote text-base sm:text-lg md:text-xl">+</span>
            <div className="border border-ticnote/50 rounded-lg px-2 sm:px-3 md:px-4 py-1 sm:py-2 bg-white/[0.03]">
              <span className="text-xs sm:text-sm md:text-base text-white">3. 敏感数据</span>
            </div>
            <span className="text-ticnote text-base sm:text-lg md:text-xl">+</span>
            <div className="border border-ticnote/50 rounded-lg px-2 sm:px-3 md:px-4 py-1 sm:py-2 bg-white/[0.03]">
              <span className="text-xs sm:text-sm md:text-base text-white">4. 审计日志</span>
            </div>
          </div>

          {/* 金句 */}
          <div className="border-t border-white/20 pt-4 sm:pt-6 md:pt-8">
            <p className="text-sm sm:text-lg md:text-2xl text-white">
              让AI成为你的 <span className="text-ticnote font-semibold">Trusted Advisor</span>
            </p>
            <p className="text-xs sm:text-base md:text-xl text-white mt-2 sm:mt-3">
              知道所有事，但知道什么话该对谁说
            </p>
          </div>

        </div>

      </div>
    </Slide>
  );
}
