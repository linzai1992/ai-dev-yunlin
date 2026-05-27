'use client';

import Slide from './Slide';

export default function ResultSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 页面标题 */}
        <div className="mb-10 md:mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            我们的<span className="text-ticnote">研发效率</span>变化
          </h1>
        </div>
        
        {/* 核心数据展示 */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16">
          
          {/* 人效提升 */}
          <div className="flex flex-col items-center text-center">
            <div className="text-7xl md:text-8xl font-bold text-white mb-4">
              +80%
            </div>
            <div className="text-xl text-white/80">
              整体人效同比提升 🚀
            </div>
          </div>

          {/* 分隔线 */}
          <div className="hidden md:block w-px h-32 bg-white/30" />

          {/* 一人多角色 */}
          <div className="flex flex-col items-center text-center">
            <div className="text-7xl md:text-8xl font-bold text-ticnote mb-4">
              1→N
            </div>
            <div className="space-y-2">
              <p className="text-lg text-white/80">
                一个研发 + AI Agent 团队
              </p>
              <p className="text-base text-white/40">
                前端 · 后端 · 测试 · 文档 · 部署
              </p>
            </div>
          </div>

        </div>

        {/* 底部注脚 */}
        <div className="mt-12 text-center">
          <p className="text-white/40 text-sm font-mono">
            数据来源：出门问问 2025 年实践数据
          </p>
        </div>
      </div>
    </Slide>
  );
}
