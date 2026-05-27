'use client';

import Slide from './Slide';

export default function TipsFinalSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[0%] right-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[20%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-6 md:px-12 py-8">
        
        {/* 标题 */}
        <div className="text-center mb-6 md:mb-8">
          <h1 className="text-3xl md:text-5xl font-bold text-white">
            💡 <span className="text-ticnote">锦囊妙计</span>
          </h1>
        </div>

        {/* 飞哥的卡片 - 米黄色背景 */}
        <div className="w-full max-w-2xl">
          <div className="rounded-2xl p-8 md:p-12 shadow-2xl min-h-[250px] md:min-h-[280px] flex flex-col items-center justify-center text-center transition-all duration-300 bg-[#faf8f5]">
            <div className="text-5xl md:text-6xl mb-4 md:mb-6">
              🔥
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-red-600">
              别废话
            </h3>
            <p className="text-base md:text-lg leading-relaxed max-w-md text-red-600">
              不用AI工具的都优化 —— 飞哥
            </p>
          </div>
        </div>

      </div>
    </Slide>
  );
}