'use client';

import Slide from './Slide';

export default function WechatArticleSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[20%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-8 md:px-24">

        <div className="max-w-3xl w-full space-y-6">

          {/* 第一组：价值三句 */}
          <div className="space-y-1">
            <p className="text-xl md:text-2xl font-semibold text-white">价值不是执行，而是<span className="text-ticnote">判断</span>。</p>
            <p className="text-xl md:text-2xl font-semibold text-white">价值不是速度，而是<span className="text-ticnote">质量</span>。</p>
            <p className="text-xl md:text-2xl font-semibold text-white">价值不是生成，而是<span className="text-ticnote">理解</span>。</p>
          </div>

          {/* 第二组：AI 的局限 */}
          <div className="space-y-1 text-white/60 text-base md:text-lg">
            <p>AI 能快速生成代码，但不能保证质量。</p>
            <p>AI 能理解语法，但不能理解业务。</p>
            <p>AI 能写代码，但不能承担责任。</p>
            <p className="text-white/80 font-medium mt-2">那些 AI 做不到的，才是你的价值。</p>
          </div>

          {/* 分割线 */}
          <div className="border-t border-white/10" />

          {/* 第三组：焦虑是正常的 */}
          <div className="space-y-1 text-white/60 text-base md:text-lg">
            <p>焦虑是正常的。每次工具革命，都伴随着焦虑。</p>
            <p>从手写到打字机，从面对面到远程视频，从瀑布到敏捷——</p>
            <p>每次变化，都有人问<span className="text-white/80">"我还有价值吗？"</span></p>
          </div>

          {/* 第四组：结语 */}
          <div className="space-y-1 text-white/80 text-base md:text-lg">
            <p>工具从来不会让人失业，<span className="text-ticnote font-semibold">不适应工具的人才会。</span></p>
            <p className="text-white/50 text-sm mt-2">不焦虑，不逃避，不对抗。拥抱变化，持续成长，找到新的价值。</p>
          </div>

        </div>

      </div>
    </Slide>
  );
}
