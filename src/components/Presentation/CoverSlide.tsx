'use client';

import Slide from './Slide';

export default function CoverSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 - 柔和的青色光晕 */}
      <div className="absolute top-[10%] right-[20%] w-[500px] h-[500px] bg-ticnote/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[10%] w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8">
        
        {/* 主标题区域 */}
        <div className="text-center space-y-8">
          
          {/* 主标题 */}
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
              AI 时代的<span className="text-ticnote">研发</span>要怎么做
            </h1>
          </div>
          
          {/* 副标题 */}
          <p className="text-2xl md:text-3xl text-white/80 font-light tracking-wide">
            西北工业大学 ASLP 实验室 · 给学弟学妹的分享
          </p>

        </div>

        {/* 演讲者信息 */}
        <div className="mt-16 flex flex-col items-center gap-4">
          <div className="w-24 h-24 rounded-full border-2 border-ticnote/50 p-[3px]">
            <div className="w-full h-full rounded-full overflow-hidden">
              <img src="https://oci-useast-backend-public.dupdub.com/subtitles/image/5f127f8d-9935-4ff2-9234-65581634e2ba.jpg" alt="陈云琳" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="text-center">
            <div className="text-xl font-semibold text-white">
              陈云琳
            </div>
            <div className="text-base text-white/50 mt-1">
              出门问问 高级技术总监
            </div>
            <div className="text-sm text-white/30 mt-1">
              西北工业大学 ASLP 实验室
            </div>
            <div className="text-sm text-white/30 mt-2">
              2026.03.17
            </div>
          </div>
        </div>

      </div>
    </Slide>
  );
}
