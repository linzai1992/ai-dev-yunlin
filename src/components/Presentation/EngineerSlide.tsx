'use client';

import Slide from './Slide';

export default function EngineerSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center px-8 md:px-16">
        
        {/* 标题区域 */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            <span className="text-ticnote">全栈工程师</span>
          </h1>
        </div>

        {/* 要点列表 */}
        <div className="space-y-6 max-w-3xl">
          
          {/* 要点 1 */}
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg border-2 border-ticnote flex items-center justify-center text-lg font-bold text-ticnote">
              1
            </div>
            <p className="text-xl text-white/80 leading-relaxed pt-1">
              不要求精通前后端和infra<span className="text-white/40">（有经验更好）</span>
            </p>
          </div>

          {/* 要点 2 */}
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg border-2 border-ticnote flex items-center justify-center text-lg font-bold text-ticnote">
              2
            </div>
            <p className="text-xl text-white/80 leading-relaxed pt-1">
              要对技术有<span className="text-ticnote">好奇心</span>和<span className="text-ticnote">钻研精神</span>
            </p>
          </div>

          {/* 要点 3 */}
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg border-2 border-ticnote flex items-center justify-center text-lg font-bold text-ticnote">
              3
            </div>
            <p className="text-xl text-white/80 leading-relaxed pt-1">
              要有<span className="text-ticnote">ownership</span>, 能自驱动地完成目标
            </p>
          </div>

        </div>

      </div>
    </Slide>
  );
}
