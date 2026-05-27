'use client';

import Slide from './Slide';

export default function CodeBananaSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-ticnote/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-16">
        
        {/* 顶部标题 */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            从实验到产品：<span className="text-ticnote">CodeBanana.com</span> 诞生
          </h1>
          <p className="text-xl md:text-2xl text-white/80">
            一个云端版，可团队协作的 Coding Agent.
          </p>
        </div>

        {/* 两个核心特点 */}
        <div className="space-y-4 max-w-3xl w-full">
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <div className="text-ticnote text-2xl">🌱</div>
            <div>
              <span className="font-semibold text-ticnote">环境友好</span>
              <span className="text-white">：纯云端，专属虚拟机、部署完整、模型完备</span>
            </div>
          </div>
          
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <div className="text-ticnote text-2xl">🏃</div>
            <div>
              <span className="font-semibold text-ticnote">接力棒式协作</span>
              <span className="text-white">：能力强的个体写Skill，让同事接着做下去</span>
            </div>
          </div>
        </div>

      </div>
    </Slide>
  );
}