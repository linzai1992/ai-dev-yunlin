'use client';

import Slide from './Slide';

export default function SecurityIntroSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-4 sm:px-8 md:px-20">
        
        {/* 引入 */}
        <div className="mb-4 sm:mb-6 md:mb-8 text-center">
          <p className="text-sm sm:text-base md:text-xl text-white/80 mb-2">
            当AI看到每一行代码，当AI参与每一个会议...
          </p>
          <h1 className="text-xl sm:text-2xl md:text-5xl font-bold text-white mb-2">
            当AI<span className="text-ticnote">知道所有事</span>...
          </h1>
          <p className="text-base sm:text-lg md:text-2xl text-white">
            一个真实的CEO问了我一个问题
          </p>
        </div>

        {/* 问题卡片 */}
        <div className="max-w-4xl w-full mb-4 sm:mb-6 md:mb-8">
          <div className="border-2 border-ticnote/50 rounded-xl p-4 sm:p-5 md:p-8 bg-white/[0.03]">
            <p className="text-base sm:text-lg md:text-2xl text-white leading-relaxed text-center">
              「AI看到了所有数据，<span className="text-ticnote font-semibold">会不会泄露出去？</span>」
            </p>
          </div>
        </div>

        {/* 传统逻辑 + 问题 */}
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
          {/* 左：传统逻辑 */}
          <div className="border border-white/30 rounded-xl p-3 sm:p-4 md:p-5 bg-white/[0.03]">
            <p className="text-xs sm:text-sm md:text-base text-ticnote mb-2 sm:mb-3 md:mb-4 font-medium">传统权限管理逻辑：</p>
            <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 mb-2 sm:mb-3 md:mb-4">
              <span className="text-base sm:text-lg md:text-xl text-white">📄 信息</span>
              <span className="text-lg sm:text-xl md:text-2xl text-ticnote">→</span>
              <span className="text-base sm:text-lg md:text-xl text-white">👤 人</span>
            </div>
            <p className="text-xs sm:text-sm md:text-base text-white text-center leading-relaxed">
              谁能看什么？<br/>
              财务数据只有财务部能看<br/>
              薪资只有HR能看
            </p>
          </div>

          {/* 右：问题 */}
          <div className="border border-ticnote/50 rounded-xl p-3 sm:p-4 md:p-5 bg-ticnote/5">
            <p className="text-xs sm:text-sm md:text-base text-ticnote mb-2 sm:mb-3 font-medium">⚠️ 问题：这套逻辑在AI时代失效了</p>
            <p className="text-xs sm:text-sm md:text-base text-white mb-2 sm:mb-3">
              AI要做出好判断，需要<span className="text-ticnote font-semibold">全局context</span>
            </p>
            <div className="text-xs sm:text-sm text-white/90 border-t border-white/20 pt-2 sm:pt-3 mt-2 sm:mt-3">
              <p className="mb-1">例：智能客服判断「该不该退款」需要知道：</p>
              <p className="text-ticnote">用户历史 · 产品政策 · 本月退款率 · 是否KOL</p>
            </div>
          </div>
        </div>

        {/* 金句 */}
        <div className="mt-4 sm:mt-6 md:mt-8 max-w-4xl w-full">
          <div className="border-l-4 border-ticnote pl-3 sm:pl-4 md:pl-5">
            <p className="text-sm sm:text-base md:text-xl text-white">
              💡 如果限制AI只能看部分信息，它的判断就是<span className="text-ticnote font-semibold">瞎的</span>。
            </p>
          </div>
        </div>

      </div>
    </Slide>
  );
}
