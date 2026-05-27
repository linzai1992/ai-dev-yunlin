'use client';

import Slide from './Slide';
import ImageZoom from './ImageZoom';

const examples = [
  { image: '/images/img_17_feishu_summary.png' },
  { image: '/images/img_19_feishu_search.png' },
];

const questions = [
  '上个月我开了哪些会？',
  '我跟 Bryan 讨论的主要问题有哪些？',
  '哪场会议提到南非的市场销售机会？',
  '每天晚上11点向我推送当天所有内容总结',
  '上午9点给我推送今日待办及我开会需要注意的事项',
];

export default function FeishuSlide() {
  return (
    <Slide className="relative bg-gradient-to-br from-[#0a0a1a] via-[#0d1025] to-[#0a0a1a] overflow-hidden">
      {/* 背景光效 */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-ticnote/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center px-6 md:px-16">
        
        {/* 标题区域 */}
        <div className="mb-6 md:mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            🔗 连接<span className="text-ticnote">飞书</span>
          </h1>
          <p className="text-lg text-white/60">
            当 AI 知道 Who is Who, OKR... ✨ 神奇的事情就在发生
          </p>
        </div>

        {/* 主体内容：左侧问题列表 + 右侧图片 */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-10 items-center md:items-start">
          
          {/* 左侧 - 问题列表 */}
          <div className="md:w-1/2">
            <ul className="space-y-3">
              {questions.map((question, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-ticnote text-lg">•</span>
                  <span className="text-white/90 text-base md:text-lg">{question}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 右侧 - 两张图片 */}
          <div className="md:w-1/2 flex gap-5 justify-center">
            {examples.map((example, index) => (
              <div key={index} className="w-[140px] md:w-[240px]">
                <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden border border-ticnote/30 bg-white/[0.02]">
                  <ImageZoom
                    src={example.image}
                    alt={`飞书连接示例 ${index + 1}`}
                    fill
                    objectFit="contain"
                    className="w-full h-full"
                  />
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </Slide>
  );
}
