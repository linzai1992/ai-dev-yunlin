'use client';

import Slide from './Slide';

export default function Phase1Slide() {
  const tools = [
    'ChatGPT', 'Kimi', 'Genspark', 'Cursor', '豆包', 
    'Midjourney', 'Claude', 'DeepSeek', 'Manus'
  ];

  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 - 只用绿色 */}
      <div className="absolute top-[10%] left-[30%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[30%] w-[400px] h-[400px] bg-ticnote/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-4 md:px-16">
        
        {/* 标题区域 */}
        <div className="mb-6 md:mb-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="px-3 py-1 bg-ticnote/20 rounded-full text-ticnote text-sm font-medium">Phase 1</span>
          </div>
          <h1 className="text-2xl md:text-6xl font-bold text-white mb-2">
            🛠️ AI尝鲜期：<span className="text-ticnote">打造氛围感</span>
          </h1>
          <p className="text-sm md:text-xl text-white/60">先上车再说，来不及解释</p>
        </div>

        {/* 内容区域 - 紧凑版风格 */}
        <div className="space-y-4 max-w-3xl w-full">
          
          {/* 工具尝试 */}
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote font-mono">01</span>
            <div className="flex-1">
              <span className="font-semibold text-ticnote">百花齐放的工具尝试</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {tools.map((tool) => (
                  <span key={tool} className="px-2 py-0.5 bg-white/10 rounded text-white/80 text-xs md:text-sm">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 收获清单 */}
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote font-mono">02</span>
            <div>
              <span className="font-semibold text-ticnote">大量尝试带来的收获</span>
              <div className="mt-2 space-y-1 text-sm md:text-base text-white/80">
                <div>🔥 <span className="text-white">氛围营造</span> — AI从&quot;神秘技术&quot;变成&quot;日常话题&quot;</div>
                <div>💪 <span className="text-white">能力提升</span> — 快速掌握Prompt工程、工具链组合</div>
                <div>🔍 <span className="text-white">人员分层</span> — 识别拥抱者✅ vs 顽固派❌</div>
              </div>
            </div>
          </div>

          {/* 挑战与支持 */}
          <div className="flex items-start gap-4 border border-ticnote/30 rounded-lg p-4 bg-white/[0.02]">
            <span className="text-ticnote font-mono">03</span>
            <div>
              <span className="font-semibold text-ticnote">真实挑战 & 公司支持</span>
              <div className="mt-2 space-y-1 text-sm md:text-base text-white/80">
                <div>⚠️ <span className="text-white">真实挑战</span> — 幻觉、数据不准、稳定性问题频发</div>
                <div>💼 <span className="text-white">公司支持</span> — VPN报销、工具采购、骨干培养</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </Slide>
  );
}
