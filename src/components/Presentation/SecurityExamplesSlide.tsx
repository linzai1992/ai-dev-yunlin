'use client';

import Slide from './Slide';

export default function SecurityExamplesSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-4 sm:px-8 md:px-20 py-4 sm:py-6">
        
        {/* 标题 */}
        <div className="mb-4 sm:mb-6 md:mb-8 text-center">
          <h1 className="text-lg sm:text-2xl md:text-4xl font-bold text-white">
            AI知道，但它知道<span className="text-ticnote">什么该说</span>
          </h1>
          <p className="text-xs sm:text-base md:text-xl text-white mt-2">输出分级：不是「说/不说」二元选择</p>
        </div>

        {/* 两个案例 */}
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          
          {/* 案例1: 销售问报价 */}
          <div className="border border-ticnote/40 rounded-xl p-3 sm:p-4 md:p-5 bg-white/[0.03]">
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <span className="text-xl sm:text-2xl">💼</span>
              <span className="text-base sm:text-lg md:text-xl text-white font-semibold">销售问报价建议</span>
            </div>
            
            <div className="space-y-2 sm:space-y-3">
              <div className="border-l-2 border-white/30 pl-2 sm:pl-3">
                <p className="text-xs sm:text-sm text-ticnote font-medium">问：</p>
                <p className="text-sm sm:text-base text-white">这个客户该怎么报价？</p>
              </div>
              
              <div className="bg-white/[0.05] rounded-lg p-2 sm:p-3">
                <p className="text-xs text-white/70 mb-1">AI知道：</p>
                <p className="text-xs sm:text-sm text-white">历史采购额、回款周期、信用评级、项目成本</p>
              </div>
              
              <div className="bg-ticnote/10 border border-ticnote/30 rounded-lg p-2 sm:p-3">
                <p className="text-xs sm:text-sm text-ticnote font-medium mb-1 sm:mb-2">答：建议报价 <span className="font-bold">65万</span></p>
                <div className="text-xs sm:text-sm text-white space-y-0.5 sm:space-y-1">
                  <p>• 历史采购：3次，均价 <span className="text-ticnote">50-70万</span></p>
                  <p>• 回款健康度：<span className="text-ticnote">A级</span>（45天）</p>
                  <p>• 项目成本：<span className="text-ticnote">48万</span></p>
                  <p>• 建议利润：<span className="text-ticnote">35%</span></p>
                </div>
                <p className="text-xs text-white/70 mt-1 sm:mt-2">✓ 给脱敏数据支撑决策</p>
              </div>
            </div>
          </div>

          {/* 案例2: HR问离职 */}
          <div className="border border-ticnote/40 rounded-xl p-3 sm:p-4 md:p-5 bg-white/[0.03]">
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <span className="text-xl sm:text-2xl">👥</span>
              <span className="text-base sm:text-lg md:text-xl text-white font-semibold">HR问离职风险</span>
            </div>
            
            <div className="space-y-2 sm:space-y-3">
              <div className="border-l-2 border-white/30 pl-2 sm:pl-3">
                <p className="text-xs sm:text-sm text-ticnote font-medium">问：</p>
                <p className="text-sm sm:text-base text-white">谁可能要离职？</p>
              </div>
              
              <div className="bg-white/[0.05] rounded-lg p-2 sm:p-3">
                <p className="text-xs text-white/70 mb-1">AI知道：</p>
                <p className="text-xs sm:text-sm text-white">产出变化、请假频率、情绪分析、薪资竞争力</p>
              </div>
              
              <div className="bg-ticnote/10 border border-ticnote/30 rounded-lg p-2 sm:p-3">
                <p className="text-xs sm:text-sm text-ticnote font-medium mb-1 sm:mb-2">答：建议关注 <span className="font-bold">张三</span></p>
                <div className="text-xs sm:text-sm text-white space-y-0.5 sm:space-y-1">
                  <p>• 近3月产出：<span className="text-ticnote">下降20%</span></p>
                  <p>• 本月请假：<span className="text-ticnote">3次</span>（均值1次）</p>
                  <p>• 司龄：<span className="text-ticnote">2.5年</span>（高发期）</p>
                  <p>• 建议：<span className="text-ticnote">安排1v1</span></p>
                </div>
                <p className="text-xs text-white/70 mt-1 sm:mt-2">✓ 给趋势数据，不暴露薪资</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </Slide>
  );
}
