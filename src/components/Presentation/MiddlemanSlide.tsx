'use client';

import Slide from './Slide';

export default function MiddlemanSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[400px] h-[400px] bg-ticnote/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 标题 */}
        <h1 className="text-3xl md:text-6xl font-bold text-white mb-8 md:mb-10 text-center">
          研发中的<span className="text-ticnote">中间环节</span>
        </h1>
        
        {/* 三种中间环节 */}
        <div className="space-y-3 md:space-y-4 max-w-3xl w-full mb-8">
          <div className="flex items-center gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-2xl">📄</span>
            <div>
              <span className="text-white text-base md:text-xl font-semibold">中间文档</span>
              <span className="text-white/50 text-sm md:text-base ml-2">PRD、设计稿、技术方案</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-2xl">👥</span>
            <div>
              <span className="text-white text-base md:text-xl font-semibold">中间会议</span>
              <span className="text-white/50 text-sm md:text-base ml-2">需求评审、技术对齐、进度同步</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-2xl">🔄</span>
            <div>
              <span className="text-white text-base md:text-xl font-semibold">中间传递</span>
              <span className="text-white/50 text-sm md:text-base ml-2">产品→设计→前端→后端→测试</span>
            </div>
          </div>
        </div>
        
        {/* 结论 */}
        <div className="text-center mt-6">
          <p className="text-xl md:text-2xl text-white/90">
            → 当 AI Agent 拥有<span className="text-ticnote font-bold">完整 Context</span>，
          </p>
          <p className="text-xl md:text-2xl text-white/90 mt-2">
            这些中间环节就可以被<span className="text-ticnote font-bold">大幅压缩</span>
          </p>
        </div>

      </div>
    </Slide>
  );
}
