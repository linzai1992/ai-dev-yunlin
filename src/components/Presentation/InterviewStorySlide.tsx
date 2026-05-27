'use client';

import Slide from './Slide';

export default function InterviewStorySlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-8 md:px-16">
        
        {/* 故事卡片 - 使用紧凑版风格 */}
        <div className="border border-ticnote/30 rounded-lg p-6 md:p-8 bg-white/[0.02] max-w-3xl">
          <div className="flex items-start gap-4 md:gap-5">
            {/* TicNote 头像 */}
            <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-ticnote flex items-center justify-center text-xl md:text-2xl">
              🎙️
            </div>
            
            {/* 对话内容 */}
            <div className="flex-1">
              <div className="text-ticnote font-semibold text-base md:text-lg mb-2 md:mb-3">TicNote</div>
              <p className="text-sm md:text-lg text-white leading-relaxed">
                我的 TicNote 跟着我面试了同一个职位的 <span className="text-ticnote font-semibold">7 个候选人</span>后对我说：
              </p>
              <div className="mt-4 md:mt-5 pl-4 md:pl-5 border-l-2 border-ticnote">
                <p className="text-base md:text-xl text-white leading-relaxed font-mono tracking-wide">
                  "选 C 吧，抛开我们已经反复对比的经验学历和面试记录，她谈吐之间表现出的性格，<span className="text-ticnote">适合你</span> 😏"
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </Slide>
  );
}
