'use client';

import Slide from './Slide';

export default function Phase2SummarySlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 标题 */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">
            🌟 第二阶段总结：<span className="text-ticnote">涌现效应</span>的开始
          </h1>
          <p className="text-base md:text-lg text-ticnote">
            当 AI 参加每一场会议，当 AI 看到每一行代码，出现了很多"涌现"行为
          </p>
        </div>

        {/* 涌现效应 - 紧凑版 */}
        <div className="space-y-4 max-w-3xl w-full mb-8">
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote font-mono">01</span>
            <div>
              <span className="font-semibold text-ticnote">习惯 AI 老员工</span>
              <span className="text-white">：我们的组织内开始习惯并接受「AI 老员工」的存在</span>
            </div>
          </div>
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote font-mono">02</span>
            <div>
              <span className="font-semibold text-ticnote">岗位重新定义</span>
              <span className="text-white">：当 AI 参与到流程中，这个岗位有没有真人也没有那么必要了</span>
            </div>
          </div>
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote font-mono">03</span>
            <div>
              <span className="font-semibold text-ticnote">流程简化</span>
              <span className="text-white">：更多的层级和过程管理、对齐会议好像也没有那么必要了</span>
            </div>
          </div>
        </div>

        {/* 结论 */}
        <div className="text-center">
          <p className="text-2xl md:text-3xl font-bold text-ticnote">
            改变，就开始发生。
          </p>
        </div>

      </div>
    </Slide>
  );
}