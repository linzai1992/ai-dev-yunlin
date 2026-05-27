'use client';

import Slide from './Slide';
import ImageZoom from './ImageZoom';

const steps = [
  {
    image: '/images/img_06_mindmap.png',
    label: '整理工作内容',
  },
  {
    image: '/images/img_07_projects.png',
    label: '导入 TicNote',
  },
  {
    image: '/images/img_08_shadow_sales.png',
    label: '开始灌入数据',
  },
];

export default function AIEmployeeSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-4 md:px-8">
        
        {/* 标题区域 */}
        <div className="mb-4 md:mb-6 text-center">
          <h1 className="text-lg md:text-3xl font-bold text-white mb-1 md:mb-2">
            将每个人的工作搬运到 TicNote 上
          </h1>
          <p className="text-base md:text-xl text-ticnote">
            🤖 打造自己的「AI老员工」
          </p>
        </div>

        {/* 三张图片展示 - 放大 */}
        <div className="grid grid-cols-3 gap-3 md:gap-8 w-full max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center">
              {/* 步骤编号 */}
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-lg border-2 border-ticnote flex items-center justify-center text-ticnote font-bold text-sm md:text-xl mb-2 md:mb-4">
                {index + 1}
              </div>
              
              {/* 图片容器 - 放大高度 */}
              <div className="relative w-full aspect-[3/4] md:aspect-[2/3] rounded-lg md:rounded-xl overflow-hidden border border-ticnote/30 bg-white/[0.02]">
                <ImageZoom
                  src={step.image}
                  alt={step.label}
                  fill
                  objectFit="contain"
                  className="w-full h-full"
                />
              </div>
              
              {/* 标签 */}
              <p className="mt-2 md:mt-4 text-white/60 font-medium text-center text-xs md:text-base">
                {step.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </Slide>
  );
}
