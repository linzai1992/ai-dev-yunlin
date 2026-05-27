'use client';

import Slide from './Slide';

export default function CodeBananaPageSlide() {
  return (
    <Slide className="relative w-full h-full bg-[#0a0a1a] overflow-hidden">
      {/* 顶部标题栏 */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-[#0a0a1a] via-[#0a0a1a]/90 to-transparent px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="text-xl">🍌</span>
          <h2 className="text-lg md:text-xl font-bold text-white">
            CodeBanana <span className="text-ticnote">产品介绍</span>
          </h2>
          <span className="text-white/30 text-sm ml-auto hidden md:block">↕ 可滚动浏览</span>
        </div>
      </div>
      
      {/* iframe 容器 */}
      <div className="w-full h-full pt-14">
        <iframe
          src="https://b6282daf-ae67-491d-a5a3-e2b5973875c-woad.codebanana.app/"
          className="w-full h-full border-0"
          title="CodeBanana Product Page"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
        />
      </div>
    </Slide>
  );
}
