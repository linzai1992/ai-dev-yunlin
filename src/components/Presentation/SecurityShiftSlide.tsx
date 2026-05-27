'use client';

import Slide from './Slide';

export default function SecurityShiftSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-4 sm:px-8 md:px-20 py-4 sm:py-6">
        
        {/* 标题 */}
        <div className="mb-4 sm:mb-6 md:mb-8 text-center">
          <h1 className="text-lg sm:text-2xl md:text-4xl font-bold text-white">
            新逻辑：<span className="text-ticnote">按权限输出</span>
          </h1>
        </div>

        {/* 新逻辑图示 */}
        <div className="max-w-4xl w-full mb-4 sm:mb-6 md:mb-8">
          <div className="flex items-center justify-center gap-1 sm:gap-2 md:gap-4 flex-wrap">
            <div className="border border-white/40 rounded-lg px-2 sm:px-3 md:px-4 py-1 sm:py-2 bg-white/[0.05]">
              <span className="text-xs sm:text-sm md:text-lg text-white">📄 全部信息</span>
            </div>
            <span className="text-base sm:text-lg md:text-xl text-ticnote">→</span>
            <div className="border border-ticnote/60 rounded-lg px-2 sm:px-3 md:px-4 py-1 sm:py-2 bg-ticnote/10">
              <span className="text-xs sm:text-sm md:text-lg text-white">🤖 AI</span>
            </div>
            <span className="text-base sm:text-lg md:text-xl text-ticnote">→</span>
            <div className="border-2 border-ticnote rounded-lg px-2 sm:px-3 md:px-4 py-1 sm:py-2 bg-ticnote/20">
              <span className="text-xs sm:text-sm md:text-lg text-white font-medium">🔐 权限过滤</span>
            </div>
            <span className="text-base sm:text-lg md:text-xl text-ticnote">→</span>
            <div className="border border-white/40 rounded-lg px-2 sm:px-3 md:px-4 py-1 sm:py-2 bg-white/[0.05]">
              <span className="text-xs sm:text-sm md:text-lg text-white">👤 用户</span>
            </div>
          </div>
        </div>

        {/* System Prompt 示例 */}
        <div className="max-w-4xl w-full">
          <p className="text-xs sm:text-sm md:text-base text-ticnote mb-2 sm:mb-3 font-medium">技术实现：System Prompt 注入身份与规则</p>
          <div className="bg-[#1e1e2e] border border-ticnote/30 rounded-xl p-3 sm:p-4 md:p-5 font-mono text-xs sm:text-sm overflow-x-auto">
            <div className="text-ticnote mb-2 sm:mb-3 font-semibold"># 权限过滤层配置</div>
            <div className="space-y-2 sm:space-y-3">
              <div>
                <span className="text-ticnote">user_context:</span>
              </div>
              <div className="pl-2 sm:pl-4 text-white space-y-0.5 sm:space-y-1">
                <div>name: <span className="text-amber-300">"张三"</span></div>
                <div>role: <span className="text-amber-300">"销售经理"</span></div>
                <div>department: <span className="text-amber-300">"华东区销售部"</span></div>
                <div>permission_level: <span className="text-amber-300">3</span></div>
              </div>
              <div className="mt-2 sm:mt-4">
                <span className="text-ticnote">output_rules:</span>
              </div>
              <div className="pl-2 sm:pl-4 text-white space-y-0.5 sm:space-y-1">
                <div><span className="text-red-400">- deny:</span> 具体薪资、个人隐私、未公开财务</div>
                <div><span className="text-amber-300">- mask:</span> 客户预算 → 显示范围</div>
                <div><span className="text-ticnote">- allow:</span> 产品信息、历史采购、公开政策</div>
              </div>
              <div className="mt-2 sm:mt-4">
                <span className="text-ticnote">fallback:</span>
                <span className="text-amber-300"> "需要更高权限，请联系负责人"</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trusted Advisor 类比 */}
        <div className="mt-4 sm:mt-6 md:mt-8 max-w-4xl w-full">
          <div className="border-l-4 border-ticnote pl-3 sm:pl-4 md:pl-5">
            <p className="text-sm sm:text-base md:text-xl text-white">
              AI 像 <span className="text-ticnote font-semibold">Trusted Advisor</span>：知道所有事，但知道什么话该对谁说
            </p>
            <p className="text-xs sm:text-sm md:text-base text-white/90 mt-1 sm:mt-2">类比：律师有保密义务 · 医生不随便说病史</p>
          </div>
        </div>

      </div>
    </Slide>
  );
}
