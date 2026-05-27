'use client';

import Slide from './Slide';

const projects = [
  { name: '小红书魔音工坊软文生成器', url: null },
  { name: 'B站情报站，实时对比 TicNote & 竞品', url: null },
  { name: 'DupDub 多语言邮件处理及归档复盘系统', url: null },
  { name: 'KOL 催稿系统', url: null },
  { name: '电商 Landing Page 跟踪器', url: null },
  { name: 'Notion Reddit 评论分析', url: null },
  { name: '投融资路演演示器', url: 'https://351fb843-a212-4608-86eb-30da0dc4dd4b.codebanana.app' },
  { name: 'CB 实名吐槽群，自动生成优化方案', url: null },
  { name: '做这个 PPT :)', url: 'https://ai-dev.codebanana.app' },
  { name: '机械解压键盘', url: 'https://mechanical-keyboard-typing.codebanana.app/' },
];

export default function FavoriteCBProjectsSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 w-full h-full flex flex-col justify-center px-4 md:px-16 py-4 md:py-0">
        
        {/* 标题 */}
        <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-8">
          <span className="text-2xl md:text-3xl">🍌</span>
          <h1 className="text-xl md:text-4xl font-bold text-white">
            团队用 CB 做的 <span className="text-ticnote">真实项目</span>
          </h1>
        </div>
        
        {/* 项目列表 - 两列布局 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
          {projects.map((project, index) => (
            <div
              key={index}
              className="flex items-center gap-2 md:gap-3 border border-ticnote/30 rounded-lg px-3 md:px-4 py-2 md:py-3 bg-white/[0.02] hover:bg-ticnote/5 transition-all"
            >
              <span className="text-ticnote font-bold text-sm md:text-base w-5 md:w-6 flex-shrink-0">
                {index + 1}.
              </span>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ticnote text-xs md:text-sm flex-1 truncate underline underline-offset-2 decoration-ticnote/50 hover:decoration-ticnote transition-all"
                  onClick={(e) => e.stopPropagation()}
                >
                  {project.name} ↗
                </a>
              ) : (
                <span className="text-white text-xs md:text-sm flex-1 truncate">
                  {project.name}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* 底部 */}
        <div className="mt-4 md:mt-6 text-center">
          <p className="text-white/40 text-sm">
            非程序员也能独立完成项目 — 这就是 Coding Agent 的力量
          </p>
        </div>
        
      </div>
    </Slide>
  );
}
