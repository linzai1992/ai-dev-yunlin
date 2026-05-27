'use client';

import Slide from './Slide';

export default function EvolutionSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 标题 */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-6xl font-bold text-white">
            我们是<span className="text-ticnote">如何做到</span>的?
          </h1>
        </div>

        {/* 三阶段 - 紧凑版 */}
        <div className="space-y-4 max-w-3xl w-full">
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote font-mono">01</span>
            <div>
              <span className="font-semibold text-ticnote">AI尝鲜期</span>
              <span className="text-white">：25年1-3月，打造氛围，鸡飞狗跳</span>
            </div>
          </div>
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote font-mono">02</span>
            <div>
              <span className="font-semibold text-ticnote">AI共生期</span>
              <span className="text-white">：25年3-6月，喂养"AI老员工"</span>
            </div>
          </div>
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote font-mono">03</span>
            <div>
              <span className="font-semibold text-ticnote">超级个体诞生期</span>
              <span className="text-white">：25年6月后，一个人 = 100人团队</span>
            </div>
          </div>
        </div>

      </div>
    </Slide>
  );
}