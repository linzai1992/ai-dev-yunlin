'use client';

import Slide from './Slide';

export default function Phase3Slide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        <div className="mb-6 text-center max-w-4xl">
          <div className="text-xl md:text-2xl text-white mb-3">🎯 一个真实的实验：</div>
          <div className="text-lg md:text-xl text-white/90">
            一个同事，几天时间，一个人手捏出了一款完整产品
            <span className="text-ticnote font-bold"> AI版飞书</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 max-w-5xl w-full">
          <div className="bg-white/5 border border-white/20 rounded-xl p-4">
            <div className="text-ticnote text-2xl font-bold mb-2">01</div>
            <div className="text-white text-base">完整产品<br/>（前端 + 后端 + DB）</div>
          </div>
          <div className="bg-white/5 border border-white/20 rounded-xl p-4">
            <div className="text-ticnote text-2xl font-bold mb-2">02</div>
            <div className="text-white text-base">营销网站 + 推广视频<br/>（AI生成）</div>
          </div>
          <div className="bg-white/5 border border-white/20 rounded-xl p-4">
            <div className="text-ticnote text-2xl font-bold mb-2">03</div>
            <div className="text-white text-base">管理后台 + 自动化测试<br/>（AI自己测试自己）</div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-xl p-6 max-w-3xl">
          <div className="text-yellow-400 text-lg mb-2">💡 Key Insight：</div>
          <div className="text-white text-xl">AI 降低了执行门槛，但提高了认知要求。<br/><span className="text-white/60 text-base">学弟学妹们：学会驾驭 AI，比学会某一门语言更重要。</span></div>
        </div>
      </div>
    </Slide>
  );
}
