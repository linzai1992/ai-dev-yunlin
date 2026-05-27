'use client';

import Slide from './Slide';

export default function DemoSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
        
        {/* Live Demo 标题 - 使用 font-mono 键盘输入感 */}
        <h1 className="text-5xl md:text-8xl font-bold font-mono text-ticnote mb-10">
          Live Demo
        </h1>
        
        {/* 网址 - 小写，左对齐居中，白色，小一点 */}
        <div className="flex flex-col items-start gap-4">
          <a 
            href="https://codebanana.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xl md:text-2xl font-mono text-white hover:text-ticnote transition-colors"
          >
            codebanana.com
          </a>
          <a 
            href="https://ticnote.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xl md:text-2xl font-mono text-white hover:text-ticnote transition-colors"
          >
            ticnote.com
          </a>
        </div>

      </div>
    </Slide>
  );
}
