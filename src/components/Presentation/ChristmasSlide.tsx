'use client';

import Slide from './Slide';

export default function ChristmasSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-4 md:px-16 py-4 md:py-0">
        
        {/* 圣诞彩蛋标题 */}
        <div className="flex items-center gap-3 md:gap-6 mb-4 md:mb-8">
          <span className="text-2xl md:text-5xl">🎄</span>
          <h1 className="text-2xl md:text-5xl font-bold text-white">
            圣诞<span className="text-ticnote">彩蛋</span>
          </h1>
          <span className="text-2xl md:text-5xl">🎅</span>
        </div>
        
        {/* 产品名称 */}
        <div className="mb-4 md:mb-8 text-center">
          <p className="text-sm md:text-xl text-white mb-1 md:mb-2">
            我们发布了一款很厉害的耳机
          </p>
          <p className="text-xl md:text-4xl font-bold text-ticnote">
            TicNote Pods
          </p>
        </div>
        
        {/* 响应式布局：手机端垂直，桌面端水平 - 图片和招募框对齐 */}
        <div className="flex flex-col md:flex-row items-stretch gap-4 md:gap-8 max-w-5xl">
          
          {/* 左边：图片 + KS链接 */}
          <div className="flex flex-col items-center justify-between border border-ticnote/30 rounded-xl p-4 md:p-6 bg-white/[0.02]">
            <img 
              src="/images/img_29_podsKS.png" 
              alt="TicNote Pods" 
              className="w-48 md:w-72 rounded-lg"
            />
            <a 
              href="https://www.kickstarter.com/projects/mobvoi/ticnote-pods-worlds-smartest-4g-ai-note-taking-earbuds"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 md:mt-4 px-4 md:px-6 py-2 border border-ticnote rounded-lg text-ticnote font-medium text-sm md:text-base hover:bg-ticnote/10 transition-all flex items-center gap-2"
            >
              🚀 Kickstarter 众筹 →
            </a>
          </div>
          
          {/* 右边：招募框 - 与图片高度对齐 */}
          <div className="flex-1 border border-ticnote/30 rounded-xl p-4 md:p-6 bg-white/[0.02] flex flex-col justify-center">
            <div className="text-base md:text-2xl font-bold text-ticnote mb-3 md:mb-4">
              🎁 招募【产品体验官】
            </div>
            <p className="text-white text-xs md:text-base mb-2 md:mb-4">提供体验设备：</p>
            <div className="flex items-center gap-4 md:gap-8 mb-3 md:mb-4">
              <div className="text-center">
                <div className="text-xl md:text-3xl font-bold text-ticnote">5台</div>
                <div className="text-white text-xs md:text-sm">TicNote 青春版</div>
              </div>
              <div className="text-xl md:text-2xl text-ticnote/40">+</div>
              <div className="text-center">
                <div className="text-xl md:text-3xl font-bold text-ticnote">5台</div>
                <div className="text-white text-xs md:text-sm">TicNote Pods 4G耳机</div>
              </div>
            </div>
            <p className="text-white text-xs md:text-sm">
              参与我们定期产品讨论，吐槽大会！🎤
            </p>
          </div>
          
        </div>
        
      </div>
    </Slide>
  );
}
