'use client';

import Slide from './Slide';

export default function ThankYouSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[20%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 顶部：主标题 */}
        <div className="text-center mb-6 md:mb-8">
          <h1 className="text-xl md:text-5xl font-bold text-white mb-2">
            祝大家都能
          </h1>
          <h1 className="text-2xl md:text-6xl font-bold text-ticnote">
            与 AI 共同协作
          </h1>
          <p className="text-lg md:text-2xl text-white/70 mt-4">
            在 AI 时代做更好的自己
          </p>
        </div>
        
        {/* 中间：头像和信息 */}
        <div className="flex flex-col items-center space-y-2 md:space-y-3">
          {/* 头像 */}
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-ticnote/50 p-[2px]">
            <div className="w-full h-full rounded-full overflow-hidden">
              <img 
                src="https://oci-useast-backend-public.dupdub.com/subtitles/image/5f127f8d-9935-4ff2-9234-65581634e2ba.jpg" 
                alt="陈云琳" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* 姓名 */}
          <div className="text-lg md:text-2xl font-semibold text-white">
            陈云琳
          </div>
          
          {/* 职位 */}
          <div className="text-xs md:text-base text-white/80">
            出门问问 高级技术总监
          </div>

          {/* 学校 */}
          <div className="text-xs md:text-sm text-white/50">
            西北工业大学 ASLP 实验室
          </div>
          
          {/* 公众号名称 */}
          <div className="text-xs md:text-sm text-white/70 mt-1">
            公众号：<span className="text-ticnote">我的 AI 经历</span>
          </div>
          
          {/* 二维码 */}
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden bg-white p-0.5 mt-2">
            <img 
              src="https://oci-useast-backend-public.dupdub.com/subtitles/image/f73bed72-421c-4715-a7df-172aa28776e8.jpg" 
              alt="公众号二维码" 
              className="w-full h-full object-contain"
            />
          </div>
          
          {/* 英文签名 */}
          <div className="text-xs md:text-sm text-white/60 italic text-center mt-3">
            Building the future with Agent AI,<br />
            one voice at a time
          </div>
        </div>
        
      </div>
    </Slide>
  );
}
