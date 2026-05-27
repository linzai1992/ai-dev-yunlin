'use client';

import Slide from './Slide';
import ImageZoom from './ImageZoom';

const examples = [
  { image: '/images/img_11_prod_issue.png' },
  { image: '/images/img_12_prod_meta.png' },
  { image: '/images/img_13_prod_algo.png' },
  { image: '/images/img_14_prod_ux.png' },
];

export default function ShadowSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-4 md:px-16 py-4 md:py-0">
        
        {/* 标题区域 */}
        <div className="mb-4 md:mb-8 text-center">
          <h1 className="text-base md:text-3xl font-bold text-white mb-2">
            在每个项目中，Shadow 不再是通用的 GPT
          </h1>
          <p className="text-sm md:text-lg text-ticnote font-semibold mb-1">
            而是拥有该项目完整记忆的「<span className="text-ticnote">老员工</span>」
          </p>
          <p className="text-xs md:text-base text-white/50">
            可以直接回答极其专业的问题 💡
          </p>
        </div>

        {/* 四张图片展示 - 手机端2x2更小 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 max-w-5xl mx-auto">
          {examples.map((example, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="rounded-lg md:rounded-xl overflow-hidden border border-ticnote/30 bg-white/[0.02]">
                <ImageZoom
                  src={example.image}
                  alt={`Shadow 示例 ${index + 1}`}
                  width={300}
                  height={400}
                  objectFit="contain"
                  className="w-full h-auto max-h-[140px] md:max-h-[300px]"
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </Slide>
  );
}
