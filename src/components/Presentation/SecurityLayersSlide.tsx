'use client';

import Slide from './Slide';

export default function SecurityLayersSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-4 sm:px-8 md:px-20 py-4 sm:py-6">
        
        {/* 标题 */}
        <div className="mb-4 sm:mb-6 md:mb-10 text-center">
          <h1 className="text-lg sm:text-2xl md:text-4xl font-bold text-white">
            如何培养AI的<span className="text-ticnote">职业道德</span>？
          </h1>
        </div>

        {/* 四层防护 */}
        <div className="max-w-5xl w-full grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6 mb-4 sm:mb-6 md:mb-8">
          
          {/* 第一层 */}
          <div className="border border-ticnote/40 rounded-xl p-3 sm:p-4 md:p-5 bg-white/[0.03]">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <span className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-ticnote/20 flex items-center justify-center text-ticnote text-xs sm:text-sm md:text-base font-bold">1</span>
              <span className="text-sm sm:text-base md:text-xl text-white font-semibold">System Prompt</span>
            </div>
            <p className="text-xs sm:text-sm md:text-base text-white mb-1 sm:mb-2">注入身份和规则</p>
            <p className="text-xs text-white/80 hidden sm:block">告诉AI「你是谁」「规矩是什么」</p>
            <p className="text-xs text-ticnote mt-2 sm:mt-3">类比：员工入职签的保密协议</p>
          </div>

          {/* 第二层 */}
          <div className="border border-ticnote/40 rounded-xl p-3 sm:p-4 md:p-5 bg-white/[0.03]">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <span className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-ticnote/20 flex items-center justify-center text-ticnote text-xs sm:text-sm md:text-base font-bold">2</span>
              <span className="text-sm sm:text-base md:text-xl text-white font-semibold">出口过滤</span>
            </div>
            <p className="text-xs sm:text-sm md:text-base text-white mb-1 sm:mb-2">AI输出后再过一道检查</p>
            <p className="text-xs text-white/80 hidden sm:block">检测手机号、身份证、薪资等敏感信息</p>
            <p className="text-xs text-ticnote mt-2 sm:mt-3">类比：邮件发出前的合规审查</p>
          </div>

          {/* 第三层 */}
          <div className="border border-ticnote/40 rounded-xl p-3 sm:p-4 md:p-5 bg-white/[0.03]">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <span className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-ticnote/20 flex items-center justify-center text-ticnote text-xs sm:text-sm md:text-base font-bold">3</span>
              <span className="text-sm sm:text-base md:text-xl text-white font-semibold">敏感数据处理</span>
            </div>
            <p className="text-xs sm:text-sm md:text-base text-white mb-1 sm:mb-2">极端敏感数据：加密/脱敏</p>
            <p className="text-xs text-white/80 hidden sm:block">如银行卡号显示 **** 1234</p>
            <p className="text-xs text-ticnote mt-2 sm:mt-3">注：这类数据量应该非常小</p>
          </div>

          {/* 第四层 */}
          <div className="border border-ticnote/40 rounded-xl p-3 sm:p-4 md:p-5 bg-white/[0.03]">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <span className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-ticnote/20 flex items-center justify-center text-ticnote text-xs sm:text-sm md:text-base font-bold">4</span>
              <span className="text-sm sm:text-base md:text-xl text-white font-semibold">审计日志</span>
            </div>
            <p className="text-xs sm:text-sm md:text-base text-white mb-1 sm:mb-2">记录谁问了什么、AI答了什么</p>
            <p className="text-xs text-white/80 hidden sm:block">反复试图套敏感信息 → 触发预警</p>
            <p className="text-xs text-ticnote mt-2 sm:mt-3">类比：监控威慑，提高人类警惕</p>
          </div>

        </div>

        {/* 底部说明 */}
        <div className="max-w-5xl w-full">
          <div className="border-l-4 border-ticnote pl-3 sm:pl-4 md:pl-5">
            <p className="text-sm sm:text-base md:text-xl text-white">
              💡 四层防护<span className="text-ticnote font-semibold">缺一不可</span>，共同构建AI的「职业道德」
            </p>
          </div>
        </div>

      </div>
    </Slide>
  );
}
