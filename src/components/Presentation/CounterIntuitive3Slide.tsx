'use client';

import Slide from './Slide';

export default function CounterIntuitive3Slide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[400px] h-[400px] bg-ticnote/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 主标题 - 一行显示 */}
        <h1 className="text-3xl md:text-6xl font-bold text-white text-center">
          <span className="text-white">反直觉三：</span>N个<span className="text-ticnote">超级个体</span> ≠ <span className="text-ticnote">超级团队</span>
        </h1>
        
        {/* 英文副标题 */}
        <p className="text-xl md:text-2xl text-gray-400 mt-6 text-center italic">
          N Super Solos ≠ 1 Super Team
        </p>

      </div>
    </Slide>
  );
}