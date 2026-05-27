'use client';

import Slide from './Slide';

export default function MeetingToWebsiteSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[10%] w-[600px] h-[600px] bg-ticnote/10 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 pt-20 pb-8">
        {/* 标题 */}
        <div className="mb-8 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            TicNote背后的 <span className="text-ticnote">Coding Agent</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80">
            让一次会议记录变成一个<span className="text-ticnote font-semibold">网站</span>
          </p>
        </div>
        
        {/* 视频容器 */}
        <div className="relative w-full max-w-5xl">
          <div className="bg-black/30 backdrop-blur rounded-2xl p-2 border border-ticnote/20">
            <video
              className="w-full h-auto rounded-xl"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="/meetingnotestolandingpage.mp4" type="video/mp4" />
              <source src="/meetingnotestolandingpage.mov" type="video/quicktime" />
              Your browser does not support the video tag.
            </video>
          </div>

        </div>
        
        {/* 底部说明 */}
        <div className="mt-8 text-center">
          <p className="text-white/60 text-lg">
            从会议笔记 → AI理解 → 自动生成网站
          </p>
        </div>
      </div>
    </Slide>
  );
}